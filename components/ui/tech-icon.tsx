import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiReactquery,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiSupabase,
  SiTailwindcss,
  SiBootstrap,
  SiFigma,
  SiGit,
  SiGithub,
  SiVercel,
  SiPostman,
  SiNpm,
  SiNotion,
} from "react-icons/si";
import { Code2, Server } from "lucide-react";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  html5: SiHtml5,
  css3: SiCss,
  javascript: SiJavascript,
  typescript: SiTypescript,
  react: SiReact,
  nextjs: SiNextdotjs,
  redux: SiRedux,
  reactquery: SiReactquery,
  nodejs: SiNodedotjs,
  express: SiExpress,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  firebase: SiFirebase,
  supabase: SiSupabase,
  tailwindcss: SiTailwindcss,
  bootstrap: SiBootstrap,
  figma: SiFigma,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
  postman: SiPostman,
  npm: SiNpm,
  notion: SiNotion,
};

// Tools without an official simple-icons logo fall back to lucide.
const fallbackMap: Record<string, IconType> = {
  vscode: Code2,
  hapi: Server,
};

export function TechIcon({ icon, size = 14 }: { icon?: string; size?: number }) {
  if (!icon) return null;
  const Icon = iconMap[icon] ?? fallbackMap[icon];
  if (!Icon) return null;
  return <Icon size={size} aria-hidden />;
}
