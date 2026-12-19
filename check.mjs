import { existsSync, readFileSync, readdirSync } from "node:fs";
const base = new URL(
  process.env.SITE_URL || "https://shaikamairahmed.com/",
).pathname.replace(/\/$/, "");
const files = readdirSync("dist", { recursive: true }).filter((f) =>
  f.endsWith(".html"),
);
for (const file of files) {
  const html = readFileSync("dist/" + file, "utf8");
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const [path, hash] = link.split("#");
    if (!path.startsWith(base + "/")) throw Error("Bad base " + link);
    const target =
      "dist" +
      path.slice(base.length) +
      (path.endsWith("/") ? "index.html" : "");
    if (!existsSync(target)) throw Error(file + " missing " + target);
    if (
      hash &&
      target.endsWith(".html") &&
      !readFileSync(target, "utf8").includes('id="' + hash + '"')
    )
      throw Error("Missing anchor " + link);
  }
}
for (const x of [
  "index.html",
  "404.html",
  "rss.xml",
  "sitemap-index.xml",
  "robots.txt",
  "resume.pdf",
  "pagefind/pagefind.js",
])
  if (!existsSync("dist/" + x)) throw Error(x);
console.log("Checked local links on " + files.length + " pages");
