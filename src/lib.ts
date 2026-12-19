import { getCollection } from "astro:content";
export const path = (s = "") =>
  import.meta.env.BASE_URL.replace(/\/$/, "") + "/" + s;
export const notes = async () =>
  (await getCollection("blog", (p) => !p.data.draft)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
export const projects = async () =>
  (await getCollection("projects", (p) => !p.data.draft)).sort(
    (a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id),
  );
export const date = (d: Date) =>
  d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
export const mins = (p: any) =>
  Math.max(1, Math.ceil((p.body || "").split(/\s+/).length / 210));
