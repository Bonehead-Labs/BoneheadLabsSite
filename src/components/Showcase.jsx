import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Crosshair,
  Layers3,
  Infinity as InfinityIcon,
  Skull,
  UsersRound,
  Globe,
  Heart,
  Factory,
  CableCar,
  Earth,
} from "lucide-react";
import { Button, Kicker, Reveal, TextLink, useMotion } from "./UI";
import Sprite from "./Sprite";
import { links, samLoadouts, software } from "../data/site";
import { InstrumentaIcon } from "../brand/instrumenta/InstrumentaIcon";

const samShots = [
  { src: "/media/sam-action.webp", label: "Combat", alt: "Sam firing into a wave of vegetable enemies at night" },
  { src: "/media/sam-chaos.webp", label: "Endless mode", alt: "A late-game run with huge hordes, fire and projectiles" },
  { src: "/media/sam-upgrades.webp", label: "Upgrades", alt: "A choice of three upgrades on the level-up screen" },
  { src: "/media/sam-shop.webp", label: "Shop", alt: "The weapon and item shop" },
];
const samTraits = [
  [Crosshair, "Manual aim"],
  [Layers3, "Weapon upgrades"],
  [Skull, "Boss fights"],
  [InfinityIcon, "Endless mode"],
];

function FanCard({ shot, index, progress, motionOn }) {
  // Cards start dealt into one pile and spread into a loose grid as the section scrolls in.
  const from = [
    ["40%", "45%", 8],
    ["-40%", "50%", -6],
    ["38%", "-40%", -10],
    ["-38%", "-45%", 12],
  ][index];
  const rest = [-5, 4, 3, -4][index];
  const x = useTransform(progress, [0.08, 0.42], [from[0], "0%"]);
  const y = useTransform(progress, [0.08, 0.42], [from[1], "0%"]);
  const rotate = useTransform(progress, [0.08, 0.42], [from[2], rest]);
  return (
    <motion.figure
      className="fan-card"
      style={motionOn ? { x, y, rotate } : { rotate: rest }}
    >
      <Link to="/games/apple-man-sam#gameplay" aria-label={`${shot.label}: view Apple Man Sam gameplay`}>
        <img src={shot.src} alt={shot.alt} width="900" height="505" loading="lazy" />
        <figcaption>{shot.label}</figcaption>
      </Link>
    </motion.figure>
  );
}

export function SamShowcase({ id = "apple-man-sam" }) {
  const ref = useRef(null);
  const motionOn = useMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const artScale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const artY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <section className="sam-show" id={id} ref={ref}>
      <div className="sam-screen">
        <motion.img
          className="sam-show-art"
          src="/media/sam-hero.webp"
          alt=""
          width="2560"
          height="827"
          loading="lazy"
          style={motionOn ? { scale: artScale, y: artY } : undefined}
        />
        <div className="sam-show-shade" aria-hidden="true" />
        <div className="sam-show-body">
          <Reveal className="sam-show-copy">
            <Kicker className="kicker-sam">
              <span className="live-dot" /> Out now on Steam
            </Kicker>
            <h2 className="sam-logo-title">
              <img src="/media/sam-logo.webp" alt="Apple Man Sam" width="1000" height="563" />
            </h2>
            <p className="sam-show-line">
              A survivors-like with manual aiming. Free demo available.
            </p>
            <ul className="trait-row" aria-label="Game features">
              {samTraits.map(([Icon, label]) => (
                <li key={label}>
                  <Icon size={17} strokeWidth={2.4} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="button-row">
              <Button href={links.steam} variant="sam">
                Get it on Steam
              </Button>
              <Button to="/games/apple-man-sam" variant="ghost-light">
                About the game
              </Button>
            </div>
          </Reveal>
          <div className="fan" aria-label="Apple Man Sam screenshots">
            {samShots.map((shot, index) => (
              <FanCard key={shot.src} shot={shot} index={index} progress={scrollYProgress} motionOn={motionOn} />
            ))}
          </div>
          <div className="sam-parade" aria-hidden="true">
            {samLoadouts.map((loadout, index) => (
              <Sprite
                key={loadout.id}
                src={`/media/sam/${loadout.id}-run.png`}
                frames={8}
                fps={11 + (index % 3)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function InstrumentaShowcase() {
  return (
    <section className="ins-show" id="instrumenta">
      <div className="ins-show-panel ii-hover">
        <div className="ins-show-glow" aria-hidden="true" />
        <Reveal className="ins-show-organ ii-play">
          <InstrumentaIcon id="instrumenta" label="The Instrumenta organ" />
        </Reveal>
        <Reveal className="ins-show-copy" delay={0.1}>
          <p className="ins-show-kicker">
            <span /> Software by Bonehead Labs
          </p>
          <h2>Instrumenta</h2>
          <p className="ins-show-lede">
            A suite of local creative tools. Everything runs on your computer.
          </p>
          <div className="ins-show-links">
            <TextLink to="/software" className="ins-show-link">
              See the applications
            </TextLink>
            <TextLink href={links.instrumenta} className="ins-show-link ins-show-link-quiet">
              Source on GitHub
            </TextLink>
          </div>
        </Reveal>
        <ul className="ins-show-apps" aria-label="Instrumenta applications">
          {software.map((app, index) => (
            <Reveal
              as="li"
              key={app.id}
              delay={0.04 * index}
              className="ins-app ii-hover"
              style={{ "--accent": app.color }}
            >
              <Link to={`/software#app-${app.id}`}>
                <InstrumentaIcon id={app.id} size={52} />
                <strong>{app.name}</strong>
                <span>{app.discipline}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <p className="ins-show-status">In development · source on GitHub</p>
      </div>
    </section>
  );
}

// Top-down operating theatre: four players around a patient. Illustrated rather than captured,
// because the game is at an early prototype stage.
const labGames = [
  {
    id: "lift",
    title: "Lift",
    image: "/media/blog-lift-announce.webp",
    width: 1536,
    height: 864,
    alt: "Lift: the keeper stands by a row of smelters under the space elevator's tower",
    pixel: true,
    line: "A 2D pixel-art factory game about running a space elevator. Build the works at the bottom and sell what they make at the top.",
    tags: [
      { icon: Factory, label: "Factory building" },
      { icon: CableCar, label: "Space elevator" },
      { icon: Layers3, label: "Pixel art" },
    ],
    note: "In playtesting. Details will change.",
    page: "/lift",
    steam: links.liftSteam,
  },
  {
    id: "suck-up-the-sea",
    title: "Suck Up the Sea",
    image: "/media/blog-suck-up-the-sea-teaser.webp",
    width: 1600,
    height: 900,
    alt: "Suck Up the Sea: a giant head rises behind a striped straw station over the sea",
    line: "A first-person co-op automation game. Drain the Earth's oceans for a very thirsty visitor, starting with a paper straw.",
    tags: [
      { icon: UsersRound, label: "Up to 12 players" },
      { icon: Globe, label: "Online co-op" },
      { icon: Earth, label: "A real Earth" },
    ],
    note: "Early in development. Details will change.",
    page: "/suck-up-the-sea",
    steam: links.seaSteam,
  },
];

export function LabProjects() {
  return (
    <div className="lab-grid">
      {labGames.map((game, index) => (
        <Reveal
          as="article"
          key={game.id}
          className={`lab-card${index % 2 ? " lab-flip" : ""}`}
          delay={index * 0.08}
        >
          <div className={`lab-art${game.pixel ? " is-pixel" : ""}`}>
            <img
              src={game.image}
              alt={game.alt}
              width={game.width}
              height={game.height}
              loading="lazy"
            />
          </div>
          <div className="lab-copy">
            <Kicker>In development</Kicker>
            <h3>{game.title}</h3>
            <p className="lab-line">{game.line}</p>
            <ul className="tag-row">
              {game.tags.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={16} aria-hidden="true" /> {label}
                </li>
              ))}
            </ul>
            <p className="lab-note">{game.note}</p>
            <div className="lab-links">
              <TextLink to={game.page}>About {game.title}</TextLink>
              <TextLink href={game.steam}>{game.title} on Steam</TextLink>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
