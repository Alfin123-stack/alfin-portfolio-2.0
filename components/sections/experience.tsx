import { experience } from "@/content/experience";
import { Carousel } from "@/components/sections/carousel";
import { ExperienceCard } from "@/components/sections/experience-card";

export function Experience() {
  return (
    <Carousel
      id="experience"
      title="Experience"
      subtitle="Roles, internships, and programs that shaped how I build and review software."
    >
      {experience.map((exp) => (
        <ExperienceCard key={`${exp.role}-${exp.org}`} exp={exp} />
      ))}
    </Carousel>
  );
}
