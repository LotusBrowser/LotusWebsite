import { SITE, PRODUCTS } from "../../config/site";

export const metadata = {
  title: "Lotus Games - Lotus",
  description: "Lotus Games is a game store for Windows, built with game developers in mind. No $100 fee to submit your game.",
};

const svgProps = { className: "icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;

const FEATURES = [
  {
    title: "No $100 upload fee",
    text: "Steam charges developers $100 for each game they list. Submitting a game to Lotus Games costs nothing.",
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M15 8.5c-.6-.9-1.7-1.5-3-1.5-1.7 0-3 1-3 2.4 0 3.2 6 1.8 6 5 0 1.5-1.3 2.6-3 2.6-1.4 0-2.6-.6-3.2-1.6M12 5v14" />
      </svg>
    ),
  },
  {
    title: "Developer console",
    text: "Add your artwork, pick your game's folder or a .zip, preview the store page and submit, all from inside the app.",
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 9l3 3-3 3M13 15h4" />
      </svg>
    ),
  },
  {
    title: "Simple updates",
    text: "Bump the version and submit new files to ship an update. Players see it in their library once it is approved.",
    icon: (
      <svg {...svgProps}>
        <path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5" />
        <path d="M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5" />
      </svg>
    ),
  },
  {
    title: "Reviewed by people",
    text: "Every new game and update is looked at by a reviewer before it appears in the store.",
    icon: (
      <svg {...svgProps}>
        <path d="M12 3l7 3v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "One library",
    text: "Browse the store, add games to your library, then install, update and play them from one place.",
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="14" y="4" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: "Sign in with Discord",
    text: "No new password to remember. Add several accounts, and choose whether they can play each other's games on your PC.",
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
      </svg>
    ),
  },
];

export default function LotusGamesPage() {
  return (
    <div>
      <header className="hero">
        <p className="eyebrow">Lotus Games · Beta</p>
        <h1 className="hero-title">
          A game store built
          <br />
          for developers.
        </h1>
        <p className="hero-tagline">{PRODUCTS.games.blurb}</p>
        <div className="hero-divider" />
      </header>

      <section className="cta" id="download">
        <a className="btn-lotus btn-green" href={PRODUCTS.games.downloadUrl}>
          <img src="/logo.png" alt="" />
          Download Lotus Games
        </a>
        <p className="fine-print">
          Version {PRODUCTS.games.version} · Free · Windows x64 ·{" "}
          <a href={PRODUCTS.games.releasesUrl} target="_blank" rel="noopener noreferrer">Release notes</a>
        </p>
        <p className="fine-print">
          By downloading, you agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.{" "}
          <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer">Questions? Ask in our Discord</a>
        </p>
      </section>

      <section className="feature-grid" aria-label="Features">
        {FEATURES.map((feature) => (
          <div className="feature-card" key={feature.title}>
            {feature.icon}
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </div>
        ))}
      </section>

      <section className="page-card usage-card" aria-labelledby="games-publish-title">
        <h2 className="section-title" id="games-publish-title">Publish your game</h2>
        <p className="lead mt-2">Getting a game into the store takes three steps.</p>
        <ul className="plain-list">
          <li>Request a free developer license in Settings and tell us what you plan to publish.</li>
          <li>Once you are approved, fill in your game&apos;s details, artwork and files on the Developer page.</li>
          <li>Submit it for review. It appears in the store when a reviewer approves it.</li>
        </ul>
      </section>

      <section className="page-card usage-card" aria-labelledby="games-beta-title">
        <h2 className="section-title" id="games-beta-title">Good to know during the beta</h2>
        <ul className="plain-list">
          <li>You need a Discord account to sign in, and an internet connection to start a game.</li>
          <li>Payments are not available yet, so every game is free to claim for now, even if it shows a price.</li>
          <li>Game uploads are limited to about 70 MB.</li>
          <li>The app is not code-signed yet, so Windows may show a SmartScreen warning the first time you run it.</li>
        </ul>
      </section>

      <section className="page-card promo" aria-labelledby="games-play-title">
        <p className="eyebrow">On Lotus Games</p>
        <h2 className="section-title" id="games-play-title">{PRODUCTS.play.name}</h2>
        <p className="lead mt-2">{PRODUCTS.play.blurb}</p>
        <div className="links">
          <a className="btn-primary" href={PRODUCTS.play.href}>About LotusPlay</a>
        </div>
      </section>
    </div>
  );
}
