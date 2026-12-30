import type { Locale } from "@/domain/entities/Locale";
import { createContainer } from "@/infrastructure/di/container";
import { isContactDeliveryConfigured } from "@/infrastructure/factories/createContactMessageGateway";
import CommandPalette from "@/presentation/components/layout/CommandPalette";
import Footer from "@/presentation/components/layout/Footer";
import Header from "@/presentation/components/layout/Header";
import AboutSection from "@/presentation/components/sections/AboutSection";
import CaseStudySection from "@/presentation/components/sections/CaseStudySection";
import ContactSection from "@/presentation/components/sections/ContactSection";
import ExperienceSection from "@/presentation/components/sections/ExperienceSection";
import HeroSection from "@/presentation/components/sections/HeroSection";
import ProjectsSection from "@/presentation/components/sections/ProjectsSection";
import StackSection from "@/presentation/components/sections/StackSection";
import { getDictionary, LOCALE_PATHS } from "@/presentation/i18n";
import { siteUrl } from "./metadata";

interface PortfolioPageProps {
  readonly locale: Locale;
}

export default async function PortfolioPage({ locale }: PortfolioPageProps) {
  const t = getDictionary(locale);
  const container = createContainer(locale);
  const [info, experience, caseStudy, projects, skillGroups] = await Promise.all([
    container.getPersonalInfo.execute(),
    container.getExperience.all(),
    container.getCaseStudy.featured(),
    container.getProjects.all(),
    container.getSkills.groups(),
  ]);

  const osProjects = [
    { title: t.os.caseTitle, badge: "CASE", href: "#case" },
    ...projects.map((p) => ({
      title: p.title,
      badge: p.badge,
      href: `#projeto-${p.id}`,
    })),
  ];

  const [timeMetric] = caseStudy.metrics;
  const headlineMetric = [timeMetric.before, "→", timeMetric.after, timeMetric.unit, t.os.metricUnit].filter(Boolean).join(" ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: info.name,
    jobTitle: info.headline,
    description: t.meta.description,
    url: new URL(LOCALE_PATHS[locale], siteUrl).href,
    email: `mailto:${info.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Pato Branco", addressRegion: "PR", addressCountry: "BR" },
    knowsAbout: info.mainStack,
    knowsLanguage: ["pt-BR", "en"],
    sameAs: info.contactChannels.filter((c) => c.kind === "github" || c.kind === "linkedin").map((c) => c.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip-link" href="#conteudo">
        {t.skipLink}
      </a>
      <Header t={t} locale={locale} />
      <main id="conteudo" tabIndex={-1}>
        <HeroSection t={t} info={info} osProjects={osProjects} headlineMetric={headlineMetric} />
        <AboutSection t={t} info={info} />
        <ExperienceSection t={t} items={experience} />
        <StackSection t={t} groups={skillGroups} />
        <CaseStudySection t={t} study={caseStudy} />
        <ProjectsSection t={t} projects={projects} />
        <ContactSection
          t={t}
          firstName={info.firstName}
          email={info.email}
          channels={info.contactChannels}
          formEnabled={isContactDeliveryConfigured()}
        />
      </main>
      <Footer t={t.footer} name={info.name} />
      <CommandPalette t={t.palette} sections={t.sections} lang={t.lang} links={info.contactChannels} />
    </>
  );
}
