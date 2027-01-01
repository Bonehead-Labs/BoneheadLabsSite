import { SEO } from "../components/UI";
import { GameFooter, GameHeader, TrailerLink } from "../components/GamePage";
import { links } from "../data/site";
import "../styles/game-pages.css";

// Steam counts visits and wishlists from this page under "website".
const steam = `${links.liftSteam}?utm_source=website&utm_medium=game_page`;

// The page rides down the cable, so the stops run from orbit to the ground.
const stops = [
  {
    id: "station",
    title: "The station",
    text: "At the top of the lift is your very own warehouse and store front, in geostationary orbit. Once it’s repaired, traders from across the stars come to buy your goods.",
    src: "/media/lift/09_spacewalk_weld.webp",
    alt: "A figure in a white suit welds the hull of the station, with the blue edge of the planet behind",
  },
  {
    id: "freight",
    title: "The freight doors",
    text: "Your goods are packed here and sent up the lift. You can join them on the journey.",
    src: "/media/lift/10_freight_doors.webp",
    alt: "The ground station of Lift 07, where robot arms and small cranes load crates at two freight doors",
  },
  {
    id: "works",
    title: "The works",
    text: "Drill, smelt, manufacture and belt your goods. Start with low level technology, and research your way through to advanced machines.",
    src: "/media/lift/03_works_wide.webp",
    alt: "A large factory seen from above, with long belts between smelters and assemblers",
  },
  {
    id: "town",
    title: "Dustwater",
    text: "The town near your lift thrived when it last ran. Bring in trade, get to know the townsfolk, and it grows with you. You won’t be unopposed.",
    src: "/media/lift/13_square_night.webp",
    alt: "The town square at night with lit windows, and Abel saying that people have started coming out in the evenings again",
  },
];

export default function Lift() {
  return (
    <div className="gp gp-lift">
      <SEO
        title="Lift"
        description="Lift is a 2D pixel-art factory game about running a space elevator. Build a factory at the bottom and sell what it makes at the top. Planned for 2027 on Steam."
        image="/media/lift/share.jpg"
      />
      <header className="lift-hero">
        <div className="gp-wrap">
          <GameHeader>
            <a className="gp-wide" href="#station">
              The station
            </a>
            <a className="gp-wide" href="#works">
              The works
            </a>
            <a className="gp-wide" href="#town">
              Dustwater
            </a>
            <a href="#trailer">Trailer</a>
            <a href={steam} target="_blank" rel="noreferrer">
              Steam
            </a>
          </GameHeader>
          <h1>
            <img
              src="/media/lift/logo.webp"
              alt="Lift"
              width="900"
              height="515"
            />
          </h1>
          <div className="lift-say">
            <p>
              Build a factory at the bottom of a space elevator. Sell what it
              makes at the top.
            </p>
            <a className="gp-btn" href={steam} target="_blank" rel="noreferrer">
              Wishlist on Steam
            </a>
            <small>Single-player. Planned for 2027.</small>
          </div>
        </div>
      </header>

      <div className="lift-ride">
        <span className="lift-cable" aria-hidden="true" />
        <div className="gp-wrap">
          {stops.map(({ id, title, text, src, alt }) => (
            <section className="lift-stop" id={id} key={id}>
              <div className="lift-copy">
                <span className="lift-lamp" aria-hidden="true" />
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
              <div className="lift-frame">
                <img
                  src={src}
                  alt={alt}
                  width="1920"
                  height="1080"
                  loading="lazy"
                />
                {[1, 2, 3, 4].map((corner) => (
                  <i key={corner} aria-hidden="true" />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="lift-end" id="trailer">
        <div className="gp-wrap">
          <h2>Bring Lift 07 back online</h2>
          <p>It shut down a long time ago. Now it’s yours.</p>
          <TrailerLink
            href={steam}
            src="/media/lift/trailer.webp"
            width="1080"
            height="608"
          >
            Watch the trailer on Steam
          </TrailerLink>
          <a className="gp-btn" href={steam} target="_blank" rel="noreferrer">
            Wishlist on Steam
          </a>
        </div>
      </section>

      <GameFooter
        game="Lift"
        aiNote="I use generative AI in development, for code and some of the art."
        steam={steam}
        others={[
          { label: "Suck Up the Sea", to: "/suck-up-the-sea" },
          { label: "Apple Man Sam", to: "/games/apple-man-sam" },
        ]}
      />
    </div>
  );
}
