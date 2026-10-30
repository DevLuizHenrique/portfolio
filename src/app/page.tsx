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

export default async function Home() {
  const container = createContainer();
  const [info, experience, caseStudy, projects, skillGroups] = await Promise.all([
    container.getPersonalInfo.execute(),
    container.getExperience.all(),
    container.getCaseStudy.featured(),
    container.getProjects.all(),
    container.getSkills.groups(),
  ]);

  const osProjects = [
    { title: "Faturamento Hospitalar", badge: "CASE", href: "#case" },
    ...projects.map((p) => ({
      title: p.title,
      badge: p.statusLabel === "Em desenvolvimento" ? "WIP" : p.year,
      href: `#projeto-${p.id}`,
    })),
  ];

  const [timeMetric] = caseStudy.metrics;
  const headlineMetric = [timeMetric.before, "→", timeMetric.after, timeMetric.unit, "/ documento"].filter(Boolean).join(" ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: info.name,
    jobTitle: info.role,
    email: `mailto:${info.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Pato Branco", addressRegion: "PR", addressCountry: "BR" },
    knowsAbout: info.mainStack,
    sameAs: info.contactChannels.filter((c) => c.kind === "github" || c.kind === "linkedin").map((c) => c.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <HeroSection info={info} osProjects={osProjects} headlineMetric={headlineMetric} />
        <AboutSection info={info} />
        <ExperienceSection items={experience} />
        <StackSection groups={skillGroups} />
        <CaseStudySection study={caseStudy} />
        <ProjectsSection projects={projects} />
        <ContactSection
          firstName={info.firstName}
          email={info.email}
          channels={info.contactChannels}
          formEnabled={isContactDeliveryConfigured()}
        />
      </main>
      <Footer name={info.name} />
      <CommandPalette links={info.contactChannels} />
    </>
  );
}
