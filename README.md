# Bonehead Labs

The independent studio website, built with React, Vite and Framer Motion. Bonehead Labs has the homepage; Apple Man Sam has its own campaign page. The site also contains games, the Instrumenta software page, the studio story, a blog and contact details.

## Local development

Use Node.js 22 and npm, matching the deployment workflow.

```bash
npm ci
npm run dev
```

Development runs at http://localhost:3000.

## Review before publishing

```bash
npm run build:review
npm run preview:review
```

Open **http://localhost:4173**. When running in WSL, this address is also available from the Windows browser through WSL localhost forwarding. Vite also prints a network address if needed.

The review build goes into `.preview-dist/`, which is ignored by Git. The review server binds to all interfaces so the preview can be reached from the host machine. Stop it with Ctrl+C. These commands do not publish or modify the existing `dist/` deployment output.

After editing, run `npm run build:review` again and refresh the browser. Use the development server when you want live reload.

## Pages and content

| Address                | Content                                                     |
| ---------------------- | ----------------------------------------------------------- |
| `/`                    | Bonehead Labs studio homepage and featured work             |
| `/games`               | Apple Man Sam, with Lift and Suck Up the Sea in development |
| `/games/apple-man-sam` | Dedicated Apple Man Sam campaign and gameplay gallery       |
| `/lift`                | Lift's own page, with its own look                          |
| `/suck-up-the-sea`     | Suck Up the Sea's own page, with its own look               |
| `/software`            | The eight Instrumenta apps and other public repositories    |
| `/about`               | Founder, studio history and the 2025 itch.io prototypes     |
| `/blog`                | Searchable blog; scheduled posts stay hidden until their date |
| `/blog/:slug`          | One Markdown post                                           |
| `/contact`             | Email address, social links and email-draft helper          |

The earlier `/projects` address redirects to `/software`; `/apple-man-sam` and `/applemansam` redirect to the game campaign. The Steam pages link to `/applemansam` and `/lift`. Legacy hash links are recovered. Unknown pages have a designed not-found screen.

- `src/data/site.js`: external links, software descriptions, prototypes, repositories, and Apple Man Sam's gallery, loadouts, bosses, maps and system requirements.
- `src/components/Mascot.jsx`: the animated vector mascot (eye tracking, blinking, click reaction). `mascotPaths.js` holds its traced layers.
- `src/components/Showcase.jsx`: the Apple Man Sam and Instrumenta showcases, and the in-development cards for Lift and Suck Up the Sea, shared by the home and games pages.
- `src/pages/Lift.jsx`, `src/pages/SuckUpTheSea.jsx`: the two game pages. They share `src/components/GamePage.jsx` and `src/styles/game-pages.css`, and use their own header and footer, so `App.jsx` hides the studio's. Their fonts are in `public/fonts/games/`. Suck Up the Sea's own accounts go in `links.seaSocial` once they exist.
- `src/components/UI.jsx`: buttons, reveals, draggable stickers and page metadata.
- `src/index.css`: fonts, design tokens, layouts, animation and responsive styles.
- `src/styles/instrumenta.css`: the `/software` page, which follows the Instrumenta brand.
- `src/blog/posts/`: the blog posts, published and scheduled. Filenames are permanent article URLs.
- `scripts/blog-schedule.mjs`: decides which posts a build includes (see [Blog posts](#blog-posts)).
- `public/media/`: optimized copies of existing studio, game and Instrumenta artwork.
- `public/fonts/instrumenta/`: self-hosted Fraunces, Commissioner and Spline Sans Mono with their licences, used across the site.

The contact form opens the visitor's email application with a draft; it does not submit to a server. Site motion respects the operating-system preference and can also be paused from the header.

## Blog posts

Add a Markdown file named `YYYY-MM-DD-slug.md` to `src/blog/posts/`, with `title`, `date`, `excerpt`, `tags`, `readTime`, `image` and `author` in its front matter. `image` is the post's cover and also the picture shown when its link is shared.

A post dated after today's date in Melbourne is scheduled: a production or review build leaves it out of the bundle, the blog, the direct-link pages and the sitemap. `npm run dev` shows every post, scheduled ones included.

The deploy workflow runs every day at 20:00 UTC, so a post appears on its date without another push. GitHub often starts scheduled runs late, by several hours at times. To publish sooner on the day, run the workflow by hand from the Actions tab. GitHub also turns scheduled runs off after 60 days without a commit.

## Production

```bash
npm run build
```

This builds `dist/`. The post-build script creates HTML entry pages with page-specific metadata and a sitemap, so direct links work on GitHub Pages. `public/404.html` handles uncatalogued paths and older links through the React router.

The GitHub Actions workflow (`.github/workflows/deploy.yml`) runs its own build and publishes it on every push to `main`, every day at 20:00 UTC, and when started by hand. It doesn't use the committed `dist/`, which was last updated in October 2026 and is out of date, so there is no need to commit a new one. The legacy `npm run deploy` helper commits `dist/` and pushes straight to `main`; a normal push does the same job.

## Content review

See [SITE_REVIEW.md](SITE_REVIEW.md) for the design scope, source notes, teaser boundaries and validation notes.
