export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  tags: string[];
  href?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "ink2tex",
    title: "Ink2TeX",
    year: "2026",
    summary: "Handwriting to typeset LaTeX in one click.",
    tags: ["Next.js", "TypeScript", "AWS", "Docker"],
    href: "https://github.com/minghui-i/latex-handwriting-converter",
    featured: true,
  },
  {
    slug: "encore",
    title: "Encore",
    year: "2026",
    summary: "A live-music app that explains why it recommends a show.",
    tags: ["React Native", "Expo", "Supabase", "TypeScript"],
    featured: true,
  },
  {
    slug: "brain-cancer-detection",
    title: "Brain cancer detection",
    year: "2024–2025",
    summary: "A CNN that classifies scans after Canny edge preprocessing.",
    tags: ["Python", "PyTorch", "OpenCV"],
    href: "https://github.com/minghui-i/brain-cancer-edge-detection",
    featured: true,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
