// Scheduled blog posts. A post whose front-matter date is after today's date in Melbourne is left
// out of the build: out of the JavaScript bundle, the blog pages, the direct-link pages and the
// sitemap. The deploy workflow rebuilds the site every morning, so a post appears on its date
// without another push. `npm run dev` shows every post, scheduled ones included.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import fm from "front-matter";

export const POSTS_DIR = path.resolve("src/blog/posts");
export const TIME_ZONE = "Australia/Melbourne";

// Today's date in Melbourne as YYYY-MM-DD.
export function today(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function postDate(file, attributes) {
  const fromFile = file.match(/^(\d{4}-\d{2}-\d{2})/)?.[1];
  const value = attributes?.date;
  const fromFrontMatter =
    value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "").trim();
  return fromFrontMatter || fromFile || "";
}

// Every post file, with its date and whether it is published as of `on`.
export function readPosts({ on = today(), includeScheduled = false } = {}) {
  return readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map((file) => {
      const raw = readFileSync(path.join(POSTS_DIR, file), "utf8");
      const { attributes } = fm(raw);
      const date = postDate(file, attributes);
      return { file, raw, attributes, date, published: date <= on };
    })
    .filter((post) => includeScheduled || post.published);
}
