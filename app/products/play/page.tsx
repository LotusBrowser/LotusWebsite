import { SITE, PRODUCTS } from "../../config/site";

export const metadata = {
  title: "LotusPlay - Lotus",
  description: "LotusPlay is a third-party PlayStation Remote Play app for Windows. Stream your PS4 or PS5 to your PC.",
};

const svgProps = { className: "icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;

const FEATURES = [
  {
    title: "Sign in with PlayStation Network",
    text: "Sign in once with your PSN account and LotusPlay finds the consoles linked to it, so there are no addresses to type in.",
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
      </svg>
    ),
  },
  {
    title: "Wake and link your console",
    text: "Wake a console in rest mode from your PC, then link it with the PIN it shows. PS4 and PS5 are both supported.",
    icon: (
      <svg {...svgProps}>
        <path d="M12 3v9" />
        <path d="M6.3 7.3a8 8 0 1 0 11.4 0" />
      </svg>
    ),
  },
  {
    title: "Tune the stream",
    text: "Pick the resolution, frame rate and bitrate, with separate bitrate settings for your home network and for playing over the internet.",
    icon: (
      <svg {...svgProps}>
        <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
        <circle cx="16" cy="7" r="2" />
        <circle cx="8" cy="17" r="2" />
      </svg>
    ),
  },
  {
    title: "Upscaling and sharpening",
    text: "Optional AMD FSR 1 upscaling with RCAS sharpening, running on your GPU, to keep the picture crisp on a larger screen.",
    icon: (
      <svg {...svgProps}>
        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
        <rect x="9" y="9" width="6" height="6" rx="1" />
      </svg>
    ),
  },
  {
    title: "Live latency readout",
    text: "An on-screen overlay shows your frame rate and average latency, so you can see what the connection is doing.",
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 13l4-4M10 2h4" />
      </svg>
    ),
  },
  {
    title: "Audio, mic and fullscreen",
    text: "Control volume and mute, switch your microphone on for party chat, and toggle fullscreen with a hotkey.",
    icon: (
      <svg {...svgProps}>
        <path d="M4 9v6h4l5 4V5L8 9z" />
        <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />
      </svg>
    ),
  },
];

export default function LotusPlayPage() {
  return (
    <div>
      <header className="hero">
        <p className="eyebrow">LotusPlay</p>
        <h1 className="hero-title">
          Your PlayStation,
          <br />
          on your PC.
        </h1>
        <p className="hero-tagline">{PRODUCTS.play.blurb}</p>
        <div className="hero-divider" />
      </header>

      <section className="cta" id="download">
        <a className="btn-lotus btn-green" href={PRODUCTS.play.downloadUrl}>
          <img src="/logo.png" alt="" />
          Get it on Lotus Games
        </a>
        <p className="fine-print">
          Free · Windows x64 · Closed source ·{" "}
          <a href={SITE.discordUrl} target="_blank" rel="noopener noreferrer">Questions? Ask in our Discord</a>
        </p>
        <p className="fine-print">
          LotusPlay is now released only on Lotus Games. Install Lotus Games, sign in, then add LotusPlay to your library.
        </p>
        <p className="fine-print">
          By downloading, you agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.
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

      <section className="page-card usage-card" aria-labelledby="play-before-title">
        <h2 className="section-title" id="play-before-title">Before you start</h2>
        <p className="lead mt-2">LotusPlay connects to a console you already own, so a few things need to be in place first.</p>
        <ul className="plain-list">
          <li>Lotus Games, where you install and update LotusPlay, and a Discord account to sign in to it.</li>
          <li>A PS4 or PS5 with Remote Play enabled, signed in to the same PlayStation Network account you use in LotusPlay.</li>
          <li>A console that is on or in rest mode, and up to date. LotusPlay reports when the console and app disagree on the Remote Play version.</li>
          <li>Windows 10 or 11 (x64) with the Microsoft Edge WebView2 runtime, which is used for the PlayStation Network sign-in window.</li>
        </ul>
      </section>

      <section className="page-card usage-card" aria-labelledby="play-about-title">
        <h2 className="section-title" id="play-about-title">About LotusPlay</h2>
        <p className="lead mt-2">
          LotusPlay is a third-party app and is not made by, affiliated with or endorsed by Sony Interactive Entertainment.
          PlayStation, PS4, PS5 and DualSense are trademarks of Sony Interactive Entertainment.
        </p>
        <p className="lead mt-2">
          LotusPlay itself is closed source. It starts and talks to Nixani Engine, a separate program that handles the
          Remote Play connection. Nixani Engine is free software under the GNU AGPL v3 and is built on chiaki-ng, and its source code is{" "}
          <a href={PRODUCTS.play.engineSourceUrl} target="_blank" rel="noopener noreferrer">available on GitHub</a>.
          The licences for the engine and its components are included in the LotusPlay download.
        </p>
      </section>
    </div>
  );
}
