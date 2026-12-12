import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import { abs } from "./seo";

/** BreadcrumbList + SoftwareApplication (with its source code) for a project page. */
export function projectJsonLd(project: Project) {
  const url = abs(`/projects/${project.slug}`);
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
        { "@type": "ListItem", position: 2, name: "Projects", item: abs("/projects") },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "@id": `${url}#app`,
      name: project.title,
      description: project.description,
      url: project.demoLink ?? url,
      applicationCategory: "WebApplication",
      operatingSystem: "Any",
      image: abs(project.image),
      screenshot: abs(project.image),
      keywords: project.stack.join(", "),
      inLanguage: "en",
      dateModified: site.updated,
      author: { "@id": `${abs("/")}/#person` },
      mainEntityOfPage: url,
      subjectOf: {
        "@type": "SoftwareSourceCode",
        name: `${project.title} source code`,
        codeRepository: project.ghLink,
        author: { "@id": `${abs("/")}/#person` },
      },
    },
  ];
  return ld;
}
