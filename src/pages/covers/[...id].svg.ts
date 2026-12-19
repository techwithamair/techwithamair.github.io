import { projects } from "../../lib";
export async function getStaticPaths() {
  return (await projects())
    .filter((x) => !x.data.art)
    .map((x) => ({ params: { id: x.id } }));
}
export function GET({ params }) {
  const seed = Array.from(String(params.id)).reduce(
    (n, c) => (n * 31 + c.charCodeAt(0)) >>> 0,
    7,
  );
  const [bg, fg] = [
    ["#103839", "#89f0ce"],
    ["#322760", "#cfc1ff"],
    ["#053f6e", "#8edffc"],
    ["#702842", "#ffbb9d"],
    ["#183b2a", "#dafa87"],
  ][seed % 5];
  const rings = Array.from(
    { length: 24 },
    (_, i) =>
      '<rect x="-118" y="-118" width="236" height="236" rx="' +
      (15 + (seed % 85)) +
      '" transform="translate(' +
      (150 + 13 * i) +
      " 150) rotate(" +
      i * (2 + (seed % 6)) +
      ')" />',
  ).join("");
  return new Response(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><rect width="600" height="300" fill="' +
      bg +
      '"/><g fill="none" stroke="' +
      fg +
      '" stroke-width="1.8">' +
      rings +
      "</g></svg>",
    { headers: { "Content-Type": "image/svg+xml" } },
  );
}
