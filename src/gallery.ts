import { existsSync } from "node:fs";
import { path } from "./lib";

export function imagePath(file: string) {
  if (
    !/^[\w./-]+$/.test(file) ||
    file.includes("..") ||
    !existsSync("public/images/" + file)
  )
    throw Error("Check project image in public/images/" + file);
  return path("images/" + file);
}
export function cover(id: string, file?: string) {
  return file ? imagePath(file) : path("covers/" + id + ".svg");
}
// Only plain-text excerpts are handed to React. Markdown stays on the case study page.
export function highlights(body: string, description: string) {
  const slides = body
    .replace(/```[\s\S]*?```/g, "")
    .replace(/<div[\s\S]*?<\/div>/g, "")
    .split(/^##\s+/m)
    .slice(1)
    .map((section) => {
      const [label, ...lines] = section.split("\n");
      const text = lines
        .join("\n")
        .trim()
        .split(/\n\s*\n/)[0]
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[*_`#]/g, "")
        .replace(/<[^>]+>/g, "")
        .trim();
      return {
        label,
        detail:
          text.length > 300
            ? text.slice(0, 296).replace(/\s+\S*$/, "") + "…"
            : text,
      };
    })
    .filter((h) => h.detail);
  return slides.length ? slides : [{ label: "Overview", detail: description }];
}
