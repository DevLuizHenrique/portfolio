import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import PortfolioPage from "@/app/_shared/PortfolioPage";
import { buildMetadata, resolveSiteUrl } from "@/app/_shared/metadata";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import type { Locale } from "@/domain/entities/Locale";
import { createContainer } from "@/infrastructure/di/container";
import { getDictionary } from "@/presentation/i18n";

const LOCALES: Locale[] = ["pt", "en"];
const ROOT = join(import.meta.dirname, "..");
const EMAIL = "lhpf95@gmail.com";

const load = async (locale: Locale) => {
  const c = createContainer(locale);
  const [info, experience, study, projects, skills] = await Promise.all([
    c.getPersonalInfo.execute(),
    c.getExperience.all(),
    c.getCaseStudy.featured(),
    c.getProjects.all(),
    c.getSkills.groups(),
  ]);
  return { info, experience, study, projects, skills, t: getDictionary(locale) };
};

const strings = (value: unknown): string[] =>
  typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(strings) : [];

const decode = (html: string) =>
  html.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&quot;/g, '"');

const render = async (locale: Locale) => decode(renderToStaticMarkup(await PortfolioPage({ locale })));

const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

const published = ["src", "public"].flatMap((dir) =>
  readdirSync(join(ROOT, dir), { recursive: true, encoding: "utf8" })
    .filter((f) => /\.(tsx?|css|html)$/.test(f))
    .map((f) => join(dir, f)),
);

const CAREER = {
  pt: [
    ["SINNCTECH", "Desenvolvedor Pleno", "07/2025 — atual"],
    ["SINNCTECH", "Desenvolvedor Júnior", "06/2024 — 06/2025"],
    ["DataOn", "Suporte Técnico", "02/2023 — 04/2024"],
    ["Leal Softwares", "Suporte Técnico", "08/2014 — 08/2016"],
  ],
  en: [
    ["SINNCTECH", "Mid-Level Software Developer", "07/2025 — Present"],
    ["SINNCTECH", "Junior Software Developer", "06/2024 — 06/2025"],
    ["DataOn", "Technical Support Analyst", "02/2023 — 04/2024"],
    ["Leal Softwares", "Technical Support", "08/2014 — 08/2016"],
  ],
};

const TERMS = {
  pt: {
    whole: "processo como um todo",
    users: "aproximadamente 150 usuários",
    metricLabels: ["Tempo médio por documento", "AIHs por pessoa/dia", "Usuários no sistema (aprox.)"],
    mvp: "MVP documentado",
    unpublished: /não o código-fonte|código-fonte não está publicado/,
    projectExperience: "experiência em projetos",
    support: ["diagnóstico de sistemas", "SQL", "implantação autônoma de clientes", "acompanhamento de cronogramas", "negócio, desenvolvimento e entrega"],
    resume: "curriculo.html",
    otherResume: "/resume.html",
    home: "/",
    lang: "pt-BR",
    languages: ["Português nativo", "Inglês intermediário — com capacidade para participar de reuniões técnicas e alinhamentos"],
  },
  en: {
    whole: "process as a whole",
    users: "approximately 150 users",
    metricLabels: ["Average time per document", "AIHs per person/day", "System users (approx.)"],
    mvp: "Documented MVP",
    unpublished: /not the source code|source code is not published/,
    projectExperience: "project experience",
    support: ["systems diagnostics", "SQL", "autonomous client onboarding and deployment", "schedule tracking", "business, development and delivery"],
    resume: "resume.html",
    otherResume: "/curriculo.html",
    home: "/en",
    lang: "en",
    languages: ["Portuguese — Native", "English — Intermediate (comfortable participating in technical meetings and team syncs)"],
  },
};

const includesAll = (text: string, terms: readonly string[]) => {
  for (const term of terms) assert.ok(text.toLowerCase().includes(term.toLowerCase()), `faltou "${term}"`);
};

describe("arquivos publicados", () => {
  test("sem alegações removidas", () => {
    const banned = [
      /87\s*%/,
      /gradua[çc][ãa]o/i,
      /ensino superior/i,
      /undergraduate|bachelor|university/i,
      /sinnc solu/i,
      /devluizhenrique\.contato/i,
      /ingl[êe]s t[ée]cnico/i,
    ];
    for (const file of published) {
      for (const pattern of banned) assert.doesNotMatch(read(file), pattern, file);
    }
  });

  test("o único e-mail publicado é o profissional", () => {
    for (const file of published) {
      for (const [email] of read(file).matchAll(/[\w.+-]+@[\w-]+\.[a-z][\w.]*/gi)) assert.equal(email, EMAIL, file);
    }
  });

  test("sem credenciais embutidas", () => {
    for (const file of published) assert.doesNotMatch(read(file), /\bre_\w{16,}|\bsk[-_]\w{16,}|\bghp_\w{20,}|BEGIN [A-Z ]*PRIVATE KEY/, file);
  });
});

test("URLs públicas não apontam para localhost por padrão", async () => {
  const site = "https://portfolio-luiz-henrique-ferreira.vercel.app";
  assert.equal(resolveSiteUrl({}), site);
  assert.equal(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "", VERCEL_PROJECT_PRODUCTION_URL: "" }), site);
  assert.equal(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "prod.example.com" }), "https://prod.example.com");
  assert.equal(
    resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://custom.example.com", VERCEL_PROJECT_PRODUCTION_URL: "prod.example.com" }),
    "https://custom.example.com",
  );

  for (const locale of LOCALES) assert.equal(String((await buildMetadata(locale)).metadataBase), `${site}/`);
  assert.equal(robots().sitemap, `${site}/sitemap.xml`);
  const pages = sitemap();
  assert.deepEqual(pages.map((p) => p.url), ["/", "/en", "/curriculo.html", "/resume.html"].map((path) => site + path));
  for (const url of strings(pages)) assert.ok(url.startsWith(site), url);
  for (const locale of LOCALES) assert.doesNotMatch(await render(locale), /localhost/);
});

for (const locale of LOCALES) {
  const terms = TERMS[locale];

  describe(`portfólio ${locale}`, () => {
    test("carreira completa, da mais recente à mais antiga", async () => {
      const { experience } = await load(locale);
      assert.deepEqual(
        experience.map((e) => [e.company.split(" · ")[0], e.title, e.period]),
        CAREER[locale],
      );
      assert.deepEqual(experience.map((e) => e.current), [true, false, false, false]);
    });

    test("métricas do case padronizadas e atribuídas ao processo", async () => {
      const { study, info } = await load(locale);
      assert.deepEqual(
        study.metrics.map((m) => [m.before, m.after, m.badge]),
        [["20", "5", "−75%"], ["5", "15", "3×"], ["", "~150", undefined]],
      );
      assert.deepEqual(info.highlights.map((h) => h.value), ["75%", "3×", "~150"]);
      assert.deepEqual(study.metrics.map((m) => m.description), terms.metricLabels);
      includesAll(strings(info.highlights).join(" "), ["20 → 5", "5 → 15 AIHs", terms.users]);
      includesAll(info.metricsCaveat, [terms.whole]);
      includesAll(study.chapters[2].body, ["75%", "3×", terms.users, terms.whole]);
    });

    test("experiência em suporte aparece no sobre, na carreira e na stack", async () => {
      const { info, experience, t, skills } = await load(locale);
      includesAll(info.about.join(" ").replaceAll("**", ""), ["DataOn", "Leal Softwares", ...terms.support]);
      includesAll([...strings(experience), t.experience.sideTitle].join(" "), terms.support);
      includesAll(strings(t.experience).join(" "), ["DataOn", "Leal Softwares", "SQL"]);
      assert.ok(skills.find((g) => g.primary)?.skills.includes("SQL"));
    });

    test("React e TypeScript são especialidade; Go e NestJS, experiência em projetos", async () => {
      const { info, skills, t, experience, study, projects } = await load(locale);
      const secondary = /\b(NestJS|Go|golang)\b/;
      const primary = skills.filter((g) => g.primary);

      assert.equal(primary.length, 1);
      assert.deepEqual(primary[0].skills.slice(0, 2), ["React", "TypeScript"]);
      assert.doesNotMatch(strings([primary, info.mainStack, info.headline, t.os.specialtyChips, experience, study]).join(" | "), secondary);
      includesAll(skills.find((g) => g.skills.includes("NestJS"))!.label, [terms.projectExperience]);

      // toda menção precisa vir qualificada na mesma frase ("Go to a section..." não é a linguagem)
      const texts = strings([info.about, t]).filter((s) => secondary.test(s) && s !== t.palette.placeholder);
      assert.ok(texts.length > 5);
      for (const text of texts) {
        for (const sentence of text.split(/(?<=\.)\s+(?=[A-Z])/)) {
          if (secondary.test(sentence)) assert.match(sentence, /projet|project/i, sentence);
        }
      }
      assert.ok(projects.some((p) => secondary.test(p.stack)));
    });

    test("PDV-Elektron é MVP documentado, sem prometer código", async () => {
      const pdv = await createContainer(locale).getProjects.byId("pdv-elektron");
      assert.equal(pdv?.statusLabel, terms.mvp);
      assert.match(pdv.description, terms.unpublished);
      assert.match(pdv.link!.label, /^Documenta(ção|tion)$/);
      assert.equal(pdv.link!.href, "https://github.com/DevLuizHenrique/PDV-Elekton#readme");
    });

    test("contatos alinhados", async () => {
      const { info } = await load(locale);
      const href = Object.fromEntries(info.contactChannels.map((c) => [c.kind, c.href]));
      assert.equal(info.email, EMAIL);
      assert.deepEqual(href, {
        email: `mailto:${EMAIL}`,
        linkedin: "https://www.linkedin.com/in/luiz-henrique-ferreira-229b87263",
        github: "https://github.com/DevLuizHenrique",
        whatsapp: "https://wa.me/5546991397534",
        resume: `/${terms.resume}`,
      });
    });

    test("metadata localizada", async () => {
      const { info } = await load(locale);
      const meta = await buildMetadata(locale);
      assert.ok(String(meta.title).includes(info.headline));
      assert.equal(meta.alternates?.canonical, terms.home);
      assert.deepEqual(meta.alternates?.languages, { "pt-BR": "/", en: "/en", "x-default": "/" });
      assert.equal((meta.openGraph as { locale: string }).locale, locale === "pt" ? "pt_BR" : "en_US");
    });

    test("página renderiza com âncoras válidas e o idioma atual marcado", async () => {
      const html = await render(locale);
      const { info } = await load(locale);
      const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
      for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), `âncora quebrada: #${id}`);
      const switcher = html.match(/<nav class="lang-switch".*?<\/nav>/)![0];
      const [current] = switcher.match(/<a [^>]*aria-current="page"[^>]*>/)!;
      assert.match(current, new RegExp(`href="${terms.home}"`));
      assert.equal(switcher.match(/<a /g)!.length, 2);

      const jsonLd = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]);
      assert.equal(jsonLd.jobTitle, info.headline);
      assert.equal(jsonLd.email, `mailto:${EMAIL}`);
    });
  });

  test(`currículo ${terms.resume}`, async () => {
    const html = decode(read(`public/${terms.resume}`));
    const { info } = await load(locale);

    assert.match(html, /^<!DOCTYPE html>/);
    for (const tag of ["html", "head", "body", "main", "header", "section", "div", "ul", "li", "p", "a"]) {
      const count = (re: string) => html.match(new RegExp(re, "g"))?.length ?? 0;
      assert.equal(count(`<${tag}[ >]`), count(`</${tag}>`), `<${tag}> desbalanceada`);
    }
    includesAll(html, [
      `<html lang="${terms.lang}">`,
      `<p class="headline">${info.headline}</p>`,
      `href="${terms.home}"`,
      `href="${terms.otherResume}"`,
      ...info.contactChannels.filter((c) => c.kind !== "resume").map((c) => c.href),
      ...terms.languages,
      ...terms.support,
      "20 → 5",
      "75%",
      "5 → 15 AIHs",
      "3×",
      terms.users,
      terms.whole,
      terms.mvp,
    ]);
    assert.match(html, terms.unpublished);

    const positions = CAREER[locale].map(([company, title, period]) => {
      const at = html.search(new RegExp(`${company} — ${title}</h3>\\s*<p class="entry-meta">${period}<`));
      assert.ok(at > 0, `${company} — ${title} (${period})`);
      return at;
    });
    assert.deepEqual(positions, positions.toSorted((a, b) => a - b));

    const [specialty, projectSkills] = [...html.matchAll(/<ul class="chips"[\s\S]*?<\/ul>/g)].map((m) => m[0]);
    assert.match(specialty, />React<[\s\S]*>TypeScript</);
    assert.doesNotMatch(specialty, />(Go|NestJS)</);
    assert.match(projectSkills, />NestJS<[\s\S]*>Go</);
  });
}

test("versão em inglês não deixa texto em português", async () => {
  // com um gateway configurado, a seção de contato renderiza também o formulário
  process.env.CONTACT_WEBHOOK_URL = "http://localhost/hook";
  const html = (await render("en")).replaceAll("Português", "");
  delete process.env.CONTACT_WEBHOOK_URL;
  assert.ok(html.includes("Send message"));
  const visible = html.replace(/<(script|svg)[\s\S]*?<\/\1>/g, "").replace(/ (id|href|class|aria-(labelledby|controls))="[^"]*"/g, "");
  const resume = read("public/resume.html").replace("Versão em português", "");
  const { t } = await load("en");

  for (const text of [visible, strings(t).join(" "), resume]) {
    assert.doesNotMatch(text, /[ãõçáéíóúâêô]/i);
    assert.doesNotMatch(text, /\b(projetos?|sobre|contato|mensagem|para|desenvolvedor|usuarios)\b/i);
  }
});

test("currículos têm estilos de impressão", () => {
  assert.match(read("public/resume.css"), /@media print/);
});
