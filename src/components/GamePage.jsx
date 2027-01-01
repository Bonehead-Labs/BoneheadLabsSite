import { Link } from "react-router-dom";
import { links } from "../data/site";

// Shared frame for the games that have their own look: a small studio header and a footer that
// links to the other games. The studio's own header and footer are hidden on these pages (App.jsx).
export function GameHeader({ children }) {
  return (
    <nav className="gp-nav" aria-label="Main navigation">
      <Link to="/" className="gp-studio">
        <img
          src="/media/logo-dark-background.webp"
          alt="Bonehead Labs home"
          width="700"
          height="130"
        />
      </Link>
      {children}
    </nav>
  );
}

export function GameFooter({ game, aiNote, steam, social = [], others }) {
  return (
    <footer className="gp-footer">
      <div className="gp-wrap">
        <div>
          <Link to="/">
            <img
              src="/media/logo-dark-background.webp"
              alt="Bonehead Labs home"
              width="700"
              height="130"
              loading="lazy"
            />
          </Link>
          <p>
            {game} is made by Bonehead Labs, a one-person game studio in
            Melbourne.
          </p>
          <p className="gp-small">{aiNote}</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href={steam} target="_blank" rel="noreferrer">
            {game} on Steam
          </a>
          {social.map(({ label, href }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ))}
          {others.map(({ label, to }) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
          <a href={`mailto:${links.email}`}>{links.email}</a>
        </nav>
      </div>
    </footer>
  );
}

// The trailers are on Steam, so the picture opens the store page.
export function TrailerLink({ href, src, width, height, children }) {
  return (
    <a className="gp-trailer" href={href} target="_blank" rel="noreferrer">
      <img src={src} alt="" width={width} height={height} loading="lazy" />
      <span className="gp-play" aria-hidden="true">
        <svg viewBox="0 0 24 28">
          <path d="M2 2 22 14 2 26Z" fill="currentColor" />
        </svg>
      </span>
      <span className="gp-trailer-label">{children}</span>
    </a>
  );
}
