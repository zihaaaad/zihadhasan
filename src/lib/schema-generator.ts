import type { Person, WithContext } from "schema-dts";

export function generatePersonSchema(): WithContext<Person> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Zihad Hasan",
    alternateName: "জিহাদ হাসান",
    url: "https://zihadhasan.web.app",
    image: "https://zihadhasan.web.app/images/portfolio/Man_posing_for_studio_portrait.webp",
    jobTitle: "Generative AI & Full-Stack Developer",
    email: "zihad.connects@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    worksFor: {
      "@type": "Organization",
      name: "As-Sunnah Skill Development Institute",
    },
    knowsAbout: [
      "Generative AI",
      "Next.js",
      "React",
      "TypeScript",
      "Electron",
      "Python",
      "Google Apps Script",
      "Firebase",
      "Workflow Automation",
      "Information Security",
    ],
    knowsLanguage: ["Bengali", "English"],
    sameAs: [
      "https://github.com/zihaaaad",
      "https://www.linkedin.com/in/pkmzihad",
    ],
    description:
      "Generative AI and Full-Stack Developer specializing in desktop tooling, workflow automation, web engineering, and security systems.",
  };
}
