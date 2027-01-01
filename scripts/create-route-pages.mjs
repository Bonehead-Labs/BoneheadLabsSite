import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { readPosts } from "./blog-schedule.mjs";
import { shareImage } from "../src/blog/postImages.js";
const output = process.argv[2] || "dist";
const html = await readFile(path.join(output, "index.html"), "utf8");
const studioDescription =
  "Bonehead Labs is a game and software studio. Apple Man Sam is out now on Steam, and Instrumenta is a suite of local creative tools.";
const routes = [
  [
    "games",
    "Games",
    "Games from Bonehead Labs: Apple Man Sam, with Lift and Suck Up the Sea in development.",
  ],
  [
    "games/apple-man-sam",
    "Apple Man Sam",
    "Apple Man Sam is a survivors-like roguelite with manual aiming, weapon upgrades, bosses and endless mode. Out now on Steam, with a free demo.",
    "/media/sam-hero.webp",
  ],
  [
    "apple-man-sam",
    "Apple Man Sam",
    "Apple Man Sam is a survivors-like with manual aiming. Out now on Steam, with a free demo.",
    "/media/sam-hero.webp",
  ],
  [
    "applemansam",
    "Apple Man Sam",
    "Apple Man Sam is a survivors-like with manual aiming. Out now on Steam, with a free demo.",
    "/media/sam-hero.webp",
  ],
  [
    "lift",
    "Lift",
    "Lift is a 2D pixel-art factory game about running a space elevator. Build a factory at the bottom and sell what it makes at the top. Planned for 2027 on Steam.",
    "/media/lift/share.jpg",
  ],
  [
    "suck-up-the-sea",
    "Suck Up the Sea",
    "Suck Up the Sea is a co-op incremental game for 1 to 12 players. Drain the Earth's oceans for a thirsty alien, starting with a straw. Planned for 2027 on Steam.",
    "/media/suck-up-the-sea/share.jpg",
  ],
  [
    "software",
    "Instrumenta & software",
    "Instrumenta is a suite of local creative tools for video, graphics, screenwriting, learning, chess, voice, 3D and drawing. In development, with source on GitHub.",
    "/media/instrumenta-organ.png",
  ],
  [
    "projects",
    "Instrumenta & software",
    "Tools and the Instrumenta suite from Bonehead Labs.",
  ],
  [
    "about",
    "The studio",
    "Bonehead Labs is a game and software studio founded by George Nizoridis.",
  ],
  [
    "contact",
    "Contact",
    "Contact Bonehead Labs about our games, software, support or collaboration.",
  ],
  [
    "blog",
    "Blog",
    "Updates on game and software development at Bonehead Labs.",
  ],
];
// Addresses that forward to another page. App.jsx does the redirect; the canonical link names the real page.
const aliases = {
  projects: "software",
  "apple-man-sam": "games/apple-man-sam",
  applemansam: "games/apple-man-sam",
};
// Only published posts get a page and a sitemap entry; scheduled ones wait for their date.
for (const { file, attributes } of readPosts()) {
  routes.push([
    `blog/${file.slice(0, -3)}`,
    attributes.title,
    attributes.excerpt,
    shareImage(attributes.image),
  ]);
}
const escape = (text) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const [
  route,
  title,
  description = studioDescription,
  image = "/Assets/Official-banner.png",
] of routes) {
  const canonical = `https://boneheadlabs.org/${aliases[route] ?? route}`;
  const page = html
    .replace(
      /<title>.*?<\/title>/,
      `<title>${escape(title)} — Bonehead Labs</title>`,
    )
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*/,
      (_, prefix) => prefix + escape(description),
    )
    .replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*/,
      (_, prefix) => prefix + escape(title) + " — Bonehead Labs",
    )
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*/,
      (_, prefix) => prefix + escape(description),
    )
    .replace(
      /(<meta\s+property="og:image"\s+content=")[^"]*/,
      (_, prefix) => prefix + "https://boneheadlabs.org" + image,
    )
    .replace(
      /(<meta\s+property="og:url"\s+content=")[^"]*/,
      (_, prefix) => prefix + canonical,
    )
    .replace(
      /(<link\s+rel="canonical"\s+href=")[^"]*/,
      (_, prefix) => prefix + canonical,
    );
  const target = path.join(output, route);
  await mkdir(target, { recursive: true });
  await writeFile(path.join(target, "index.html"), page);
}
const canonicalRoutes = [
  "",
  ...routes.map(([route]) => route).filter((route) => !(route in aliases)),
];
await writeFile(
  path.join(output, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalRoutes.map((route) => `  <url><loc>https://boneheadlabs.org/${route}</loc></url>`).join("\n")}\n</urlset>\n`,
);
console.log(`Created ${routes.length} direct-link pages and a sitemap.`);
