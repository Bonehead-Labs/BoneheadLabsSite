# Website update — December 2026

Prepared on branch `claude/site-update-dec-2026` and published on 12 December 2026.

## Fixes

- Apple Man Sam left early access on 2 December 2026 (Steam page checked 11 December). Every "early access" label, the homepage badge, the page metadata and the direct-link page descriptions now say it is out now on Steam; the free demo is still offered.
- Apple Man Sam page: ten loadouts (the four planned ones are playable), six bosses (Billy the Chilly and Cole the Corn as act bosses; President Potato, King Broccoli, Sheriff Shallot and Emperor Eggplant as final bosses), four maps with the 1.0 menu thumbnails, 473 quests, three acts per run and Rising Tide. Facts come from the game's data files (`data/loadouts.json`, `data/levels.json`, `data/weapons.json`, `data/release_manifest.json`) and the 1.0 release notes. The boss sprites are the game's own idle sheets.
- Instrumenta: Forge3D was renamed Dimensio in October 2026, and Delineare (drawing) joined the suite, so the software page lists eight applications. Brand files are copied again from Instrumenta commit `46e32ab`. The release note links to the Windows installer on the Instrumenta releases page.
- Ward Work: the teaser said one to four players; the game design document says a crew of two to six. Later on 12 December, Lift and Suck Up the Sea took the place of the Ward Work and Bonehead Friend teasers (`bfa655f`).

## Scheduled news posts

A post whose date is after today's date in Melbourne is left out of the build (`scripts/blog-schedule.mjs`): it is not in the bundle, the blog, the direct-link pages or the sitemap. The deploy workflow now also runs every day at 20:00 UTC (7 am in Melbourne in summer), so a post appears on its date without another push. In practice GitHub starts these runs late: from 14 to 23 December they began between about 10 am and 8 pm Melbourne time, and one began just before 2 am the next day. `npm run dev` shows every post, scheduled ones included. GitHub turns off scheduled workflows in a repository with no commits for 60 days; if a post does not appear, run the workflow by hand or push a commit.

Posts follow the tone rules above: plain, first person, short, no slogans or jokes. Historical posts are unchanged.

| Date | Post |
| --- | --- |
| 12 December 2026 | Apple Man Sam 1.0 is out |
| 18 December 2026 | Instrumenta: eight apps and a Windows installer |
| 8 January 2027 | 2026 at Bonehead Labs |
| 15 January 2027 | Announcing Lift |
| 29 January 2027 | Suck Up the Sea |

The Lift pictures are the key art and Steam page screenshots from the Lift repository (`marketing/`), kept at full size because they are pixel art. The Suck Up the Sea pictures are store screenshots from its repository (`docs/art/marketing/screenshots/`), scaled to 1600 px. Lift has had a public Steam page since 13 December 2026 (`https://store.steampowered.com/app/5776710/`), so its post and its card on the games page need the link, and the post's last section needs rewording. Add the link to the Suck Up the Sea post once its page is public.

# Website redesign — October 2026

The owner asked for a full redesign with creative freedom, keeping the Bonehead mascot and promoting the games and software. The previous design is commit `22b2652` on `main`; revert to it if needed.

## Design

- Warm paper background, ink outlines and hard offset shadows taken from the mascot's line art and the Instrumenta organ's extrusion. Teal from the mascot is the studio accent.
- Type is the vendored Instrumenta set used site-wide: Fraunces with the soft and wonky axes for display, Commissioner for text, Spline Sans Mono for labels. Inter and Space Grotesk are removed.
- The mascot is now a vector trace of the original artwork (`src/assets/image.png`), split into layers. It follows the pointer with its eyes, blinks, wanders when the pointer rests, and on the homepage dances when clicked. It appears in the header, the homepage hero, the footer, the games and about pages, the Bonehead Friend teaser (draggable) and the 404 page.
- Homepage hero: the mascot stands between "Bone" and "head", with floating, draggable stickers (Apple Man Sam logo, Instrumenta marks) that respond to pointer and scroll, and a rotating Steam demo badge.
- Apple Man Sam has a dark cinematic showcase with scroll parallax and screenshot cards that deal out as the section scrolls in. Its page uses the game's green.
- Instrumenta keeps its own brand: warm ink, brass and the product marks. The `/software` page keeps the brand v2 layout, with a product row added under the hero and repositories restyled to match. The faint label colour is lightened from the brand token so it passes WCAG AA.
- Removed: the WebGL particle background and the custom cursor.
- The 2025 itch.io prototypes (Pete the Pig and the original Bonehead Friend) are studio history, not current games. They are not shown on the homepage or the games page, and the footer has no itch.io link. The about page lists them in a small "Where it started" note under the studio story.

The copy guidance from the September review still applies: direct, factual copy; no repeating white banner; no numbered sections; no decorative star or asterisk branding.

Tone (owner, October 2026): plain and normal. Use simple titles ("In development", "Blog", "About the game"), not slogans, jokes or taglines. No lines like "made by one person and a bone" or playful hints on the page.

Status (owner, October 2026): Apple Man Sam is in early access on Steam, with a free demo. Instrumenta and each of its seven applications have public repositories under `github.com/George-Nizor`; the site links to them. Most are MIT and LearnChess is GPL-3.0; Discere has no licence file, so the site says "source on GitHub" rather than "open source".

## Apple Man Sam and Ward Work additions

- Apple Man Sam page: loadouts (six live, four planned for full release), bosses, maps, system requirements and the Steam store widget. Facts, names and sprite sheets come from the private game repository (`data/loadouts.json`, `data/levels.json`, the boss arena scenes, `docs/steam_system_requirements.md`); the sprites are copied into `public/media/sam/`. Map overviews are the game's own menu thumbnails. The repository changelog is developer-facing, so the site shows no patch notes.
- The homepage and games page Apple Man Sam showcase has a row of the six loadouts running.
- Ward Work: the teaser now carries the pitch (co-op hospital game for one to four players, physics-based surgery), tags and an illustrated operating theatre. It is still marked as an early prototype; no in-game captures are shown, and design specifics that may change (the money goal, roguelite structure) are left out.

## Validation

- Production build passes.
- axe WCAG 2 A/AA and 2.1 AA checks on nine routes at 1440 and 390 pixels: no violations, no horizontal overflow.
- Checked in Chromium: mascot click reaction, motion pause toggle, mobile menu open and navigation, desktop and mobile layouts of every page.

# Website review — September 2026

The owner approved this redesign for publication on 7 September 2026, after reviewing the local preview.

## What changed

- Restored Bonehead Labs as the homepage, with an animated mascot, featured work, studio introduction and blog.
- Gave Apple Man Sam its own campaign at `/games/apple-man-sam`, with prominent homepage placement, Steam links and a keyboard-accessible screenshot gallery.
- Rebuilt all existing page layouts around charcoal, warm paper, cyan, local typography and the existing artwork. Instrumenta uses its own orange accent and existing product marks; Apple Man Sam uses green.
- Removed the research offering and its navigation. Removed invented premium-tool placeholders; retained the existing software repositories.
- Teased Ward Work and the next chapter of Bonehead Friend. Neither teaser contains prototype screenshots, detailed mechanics, release dates or a new download claim. The earlier public Bonehead Friend demo remains explicitly labelled as the original 2025 demo.
- Introduced Instrumenta and eight applications as an early software preview with a planned open source release. No licence, distribution package, model redistribution rights or availability is asserted.
- Added mobile navigation, reduced motion and animation pause, image enlargement, blog filtering/search, form labels and validation, a skip link and a not-found page.
- Added direct-route HTML files, per-page metadata, legacy link recovery, robots.txt and a sitemap.

## Copy and motion revision

The owner prefers direct, factual copy, with more artwork and icons and fewer words. Do not restore the repeating white text banner. Do not add numbered sections or decorative star/asterisk branding in future revisions. The current headings, marketing descriptions, navigation labels, teasers and page metadata have been rewritten in that voice. Historical blog articles retain their original text.

A large WebGL particle form now moves across the background, rotates and changes perspective as the reader scrolls. It uses cyan for the studio, green for games and orange for software. Rendering is capped at roughly 30 frames per second with fewer particles and lower pixel density on mobile; hidden tabs suspend rendering. Browsers without WebGL, or after graphics context loss, receive a static CSS fallback.

A mouse cursor with a trailing halo expands over links and buttons and contracts on press. Text fields, screenshot dialogs, keyboard use and touch devices retain native cursor behaviour. The global pause control and system reduced-motion setting disable the custom cursor and stop the particle animation.

## Artwork and density revision

Removed the repeating white banner and its animation/styles. Added three linked Apple Man Sam gameplay previews on the home and games pages, image cards for recent blog posts, and a gameplay image in the studio history. Instrumenta categories and prototype descriptions now use meaningful icons with short labels. The software artwork is larger, and studio, game and app descriptions are shorter. All imagery comes from existing site assets.

## Content sources inspected

All source-project work was read-only. No private source files, internal screenshots or project folders were copied into the website.

- Studio history: existing `src/pages/About.jsx` and the studio homepage before commit `c1d1680` (reviewed at `dae7230`). Founder identity, story, AI-assisted approach, existing demos, contact information and repository links are retained.
- Apple Man Sam: the site's existing version-three campaign art and screenshots, plus the [public Steam listing](https://store.steampowered.com/app/4293080/Apple_Man_Sam/) checked on 7 September 2026. Steam says “Coming soon” and offers a demo; the site's prior September release promise has been replaced accordingly.
- Ward Work: reviewed the project design and development notes. Public copy is limited to a working title, hospital setting, co-op play and physics-based interaction.
- Bonehead Friend: reviewed the project design and development notes. Public copy is limited to a desktop companion, physics and interaction. The visual uses the existing studio mascot.
- Instrumenta: reviewed suite documentation, individual application documentation and brand assets. The preview covers Imago, Motus, Ludere, Fabula, Forge3D, Luna, Discere and LearnChess. Product marks are optimized copies of the existing suite artwork.
- Journal articles remain historical. A dated archive note contextualizes old pricing, tools and project plans; shared article footers now point to software instead of the discontinued research offering.

## Assets and release boundaries

`public/media/` contains resized WebP versions of existing assets. Original source artwork remains intact. Local Inter and Space Grotesk fonts include their licence files in `public/fonts/`. No remote font or analytics service is introduced.

Instrumenta copy remains deliberately provisional. The owner approved the current teaser wording and future open source statement for publication; this does not constitute a software licensing review. The page supplies no unreviewed source/download link or promises about bundled voice/model rights.

## Preview

```bash
npm run build:review
npm run preview:review
```

Open http://localhost:4173. Output lives in `.preview-dist/`, separate from the checked-in deployment output. The active local preview server is left running for the owner's review.

## Validation

Browser captures and the local QA report are in the ignored `.review/` directory. These review files are not part of the published website. Validation includes production compilation, desktop/tablet/mobile layouts, image loading, page headings, accessibility checks, navigation, aliases, filters, search, gallery controls, dialog focus, contact validation and motion preferences.

Final validation completed:

- Production review build passed; 13 direct-route HTML entry pages and a 12-entry canonical sitemap generated.
- Inspected 10 routes at 1440, 768, 390 and 320 pixels wide. No broken images or browser runtime errors.
- Checked the rewritten pages across 40 route/viewport combinations; the accessibility audits at desktop and mobile widths reported no WCAG 2 A/AA or 2.1 AA axe violations. A narrow Instrumenta heading was corrected and rechecked at 320, 390 and 700 pixels.
- Passed software filters, blog search/filter/reset, screenshot navigation, full-screen dialog keyboard controls and focus return, mobile menu navigation, legacy route recovery, contact validation/draft handoff, and saved/live motion preferences.
- Passed 19 dedicated effect checks covering live scroll response, rendered animation frames, cursor following/hover/press, keyboard and text-field behaviour, touch devices, pause persistence, live reduced motion and missing/lost WebGL contexts.
- The artwork/density revision passed 16 checks across the home, games, software and about pages at 1440, 768, 390 and 320 pixels: no horizontal overflow, clipped headings, broken images, browser errors or axe violations. Gameplay preview links, blog image links and software filters also passed.
- Checked metadata in generated HTML and formatting/whitespace of the changed source.

These are local Chromium checks, not a claim of a complete assistive-technology or cross-browser audit. The owner has approved the visual design and content for publication. GitHub Actions records deployment status.
