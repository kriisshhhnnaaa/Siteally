// Reconstructed reference: typed portfolio content and filtering.
export type ProjectStatus = "concept" | "partial-source" | "source-available";
export interface Project {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
}
export const projects: Project[] = [
  { id: "bloom", title: "Bloom Bakehouse", category: "Commerce", status: "concept", summary: "Dessert catalogue and order enquiry experience." },
  { id: "vlora", title: "VLORA Skin", category: "Web design", status: "partial-source", summary: "Static skincare storefront." },
  { id: "blackhole", title: "Black Hole", category: "Interactive", status: "source-available", summary: "Interactive 3D visualization." },
];
export function filterProjects(category: string): Project[] {
  const key = category.trim().toLowerCase();
  return projects.filter(p => !key || key === "all" || p.category.toLowerCase() === key);
}
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
