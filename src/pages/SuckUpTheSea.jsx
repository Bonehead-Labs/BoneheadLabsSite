import { SEO } from "../components/UI";
import { GameFooter, GameHeader, TrailerLink } from "../components/GamePage";
import { links } from "../data/site";
import "../styles/game-pages.css";

// Steam counts visits and wishlists from this page under "website".
const steam = `${links.seaSteam}?utm_source=website&utm_medium=game_page`;

const steps = [
  {
    title: "You have a straw",
    text: "An alien Visitor has parked over Earth and wants to drink the ocean. Your company won the contract.",
    src: "/media/suck-up-the-sea/06_sucking_the_shallows.webp",
    alt: "Crew in orange helmets kneel at the shore, sucking up the sea, while a giant pale head watches from the sky",
  },
  {
    title: "Every litre is cash",
    text: "Spend it on bigger suckers, hoses and tanks, then trucks, boats and aircraft.",
    src: "/media/suck-up-the-sea/04_convoy.webp",
    alt: "Tanker trucks, a helicopter and a seaplane carrying water along a green coast",
  },
  {
    title: "Automate everything",
    text: "Place pumps, run the pipes and power them, and turn the sea into ice, sparkling water and steam. Build a line once, then build it a hundred times.",
    src: "/media/suck-up-the-sea/13_ice_works_at_the_station.webp",
    alt: "Rows of white tanks and blue pipes at the ice works beside the straw station",
  },
  {
    title: "Bring friends",
    text: "Up to 12 players in online co-op, or go it alone.",
    src: "/media/suck-up-the-sea/08_building_a_platform.webp",
    alt: "Crew standing on a new platform built out over clear, shallow water",
  },
];
const planet = [
  ["80 km", "about how far it is around the whole planet"],
  ["68 metres", "from Dover to Calais"],
  ["1 sea", "at a time, until you can drive across the bottom"],
  ["11 friends", "at most, all on the same Earth"],
];
// Red bands on the straw that dips into the water.
const bands = Array.from({ length: 9 }, (_, index) => index * 58 - 20);

function Straw() {
  return (
    <svg className="sea-straw" viewBox="0 0 52 470" aria-hidden="true">
      <defs>
        <clipPath id="sea-straw-clip">
          <rect x="2" y="2" width="48" height="466" rx="8" />
        </clipPath>
      </defs>
      <g clipPath="url(#sea-straw-clip)">
        <path fill="#fbeee0" d="M0 0h52v470H0z" />
        {bands.map((y) => (
          <path
            key={y}
            fill="#d8412b"
            d={`M0 ${y + 26} 52 ${y}v28L0 ${y + 54}Z`}
          />
        ))}
      </g>
      <rect
        x="2.5"
        y="2.5"
        width="47"
        height="465"
        rx="8"
        fill="none"
        stroke="#0b2149"
        strokeWidth="5"
      />
    </svg>
  );
}

export default function SuckUpTheSea() {
  return (
    <div className="gp gp-sea">
      <SEO
        title="Suck Up the Sea"
        description="Suck Up the Sea is a co-op incremental game for 1 to 12 players. Drain the Earth's oceans for a thirsty alien, starting with a straw. Planned for 2027 on Steam."
        image="/media/suck-up-the-sea/share.jpg"
      />
      <header className="sea-hero">
        <div className="gp-wrap">
          <GameHeader>
            <a className="gp-wide" href="#job">
              The job
            </a>
            <a className="gp-wide" href="#earth">
              The Earth
            </a>
            <a className="gp-wide" href="#trailer">
              Trailer
            </a>
            <a
              className="gp-btn gp-btn-small"
              href={steam}
              target="_blank"
              rel="noreferrer"
            >
              Wishlist
            </a>
          </GameHeader>
          <h1>
            <img
              src="/media/suck-up-the-sea/logo.webp"
              alt="Suck Up the Sea"
              width="900"
              height="452"
            />
          </h1>
          <p className="sea-say">
            An alien Visitor wants to drink the ocean. Grab a straw and up to 11
            friends.
          </p>
          <div className="sea-go">
            <a className="gp-btn" href={steam} target="_blank" rel="noreferrer">
              Wishlist on Steam
            </a>
          </div>
        </div>
        <svg
          className="sea-wave"
          viewBox="0 0 1200 56"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 30C100 4 200 4 300 30S500 56 600 30 800 4 900 30s200 26 300 0V56H0Z"
            fill="#17a39b"
          />
          <path
            d="M0 30C100 4 200 4 300 30S500 56 600 30 800 4 900 30s200 26 300 0"
            fill="none"
            stroke="#dff7ef"
            strokeWidth="5"
          />
        </svg>
      </header>

      <section className="sea-water" id="job">
        <Straw />
        <div className="gp-wrap">
          <ul className="sea-facts" aria-label="About the game">
            <li>Co-op incremental game</li>
            <li>1 to 12 players</li>
            <li>Planned for 2027</li>
          </ul>
          {steps.map(({ title, text, src, alt }) => (
            <article className="sea-step" key={title}>
              <div className="sea-pic">
                <img
                  src={src}
                  alt={alt}
                  width="1200"
                  height="675"
                  loading="lazy"
                />
              </div>
              <div>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sea-visitor">
        <div className="gp-wrap">
          <h2>The Visitor will wait</h2>
          <p>No timer, and no way to lose.</p>
        </div>
        <svg
          className="sea-wave"
          viewBox="0 0 1200 56"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 34C160 10 260 40 420 30S700 8 860 28s220 20 340 4V56H0Z"
            fill="#e6c594"
          />
        </svg>
      </section>

      <section className="sea-floor" id="earth">
        <div className="gp-wrap">
          <h2>It’s the real Earth, shrunk</h2>
          <p className="sea-lead">
            The sea really drains. Wrecks, treasure and lost cities turn up on
            the sea floor, and famous landmarks wait on land. Find them all for
            trading cards.
          </p>
          <img
            className="sea-big"
            src="/media/suck-up-the-sea/01_drained_mediterranean.webp"
            alt="The Mediterranean with its water gone, a bare sandy basin with the Atlantic still full behind it"
            width="1600"
            height="900"
            loading="lazy"
          />
          <ul className="sea-numbers">
            {planet.map(([number, label]) => (
              <li key={number}>
                <b>{number}</b>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sea-film" id="trailer">
        <div className="gp-wrap">
          <h2>See it drain</h2>
          <TrailerLink
            href={steam}
            src="/media/suck-up-the-sea/trailer.webp"
            width="1280"
            height="720"
          >
            Watch the trailer on Steam
          </TrailerLink>
          <a className="gp-btn" href={steam} target="_blank" rel="noreferrer">
            Wishlist on Steam
          </a>
        </div>
      </section>

      <GameFooter
        game="Suck Up the Sea"
        aiNote="Generative AI was used in development."
        steam={steam}
        social={links.seaSocial}
        others={[
          { label: "Lift", to: "/lift" },
          { label: "Apple Man Sam", to: "/games/apple-man-sam" },
        ]}
      />
    </div>
  );
}
