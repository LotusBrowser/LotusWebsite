// Installers are published as GitHub Releases on this repo (tag = version, e.g. 0.6.0 or v0.6.0).
export const RELEASES_REPO = process.env.LOTUS_RELEASES_REPO ?? 'LotusBrowser/LotusReleases';

export const SITE = {
  name: 'Lotus',
  title: 'Lotus - software that stays out of your way',
  tagline:
    'Lotus builds calm, fast software for Windows. Tools that do their job quietly, without the clutter or the tracking.',
  discordUrl: 'https://discord.gg/F8ZHvA9Z5C',
  githubUrl: 'https://github.com/LotusBrowser',
  licenseUrl: 'https://github.com/LotusBrowser/LotusWebsite/blob/main/LICENSE'
};

export const PRODUCTS = {
  lotus: {
    slug: 'lotus',
    name: 'Lotus Browser',
    blurb:
      'A fast, quiet browser for Windows. Tabs, bookmarks and downloads without the clutter, with searches on DuckDuckGo.',
    shortBlurb: 'A fast, quiet browser for Windows',
    href: '/products/lotus',
    // Fallback only: pages resolve the newest installer from GitHub Releases.
    downloadUrl: '/products/lotus/versions',
    sourceUrl: 'https://github.com/LotusBrowser/Lotus.Source',
    tags: ['Windows 10 & 11', 'Free']
  },
  sysinfo: {
    slug: 'sysinfo',
    name: 'SysInfo by Lotus',
    blurb:
      'Share your exact system specs with friends, easily. A lightweight tool that builds a clean report of your hardware and OS, with personal identifiers filtered out.',
    shortBlurb: 'Share your exact PC specs, easily',
    href: '/products/sysinfo',
    downloadUrl: 'https://github.com/LotusBrowser/SysInfo/releases/latest',
    sourceUrl: 'https://github.com/LotusBrowser/SysInfo',
    tags: ['Windows x64', 'Linux x64', 'Free', 'Source-available']
  },
  games: {
    slug: 'games',
    name: 'Lotus Games',
    blurb:
      'A game store for Windows, built with game developers in mind. Find and play games in one library, or submit your own without paying a $100 upload fee.',
    shortBlurb: 'A game store built for developers',
    href: '/products/games',
    version: '1.0-beta',
    downloadUrl: 'https://github.com/LotusBrowser/LotusGames/releases/download/1.0-beta/lotus-games.exe',
    releasesUrl: 'https://github.com/LotusBrowser/LotusGames/releases',
    tags: ['Windows x64', 'Free', 'Beta', 'Closed source']
  },
  play: {
    slug: 'play',
    name: 'LotusPlay',
    blurb:
      'A third-party PlayStation Remote Play app for Windows. Stream your PS4 or PS5 to your PC with upscaling, a latency readout and quick controls, no browser tab required.',
    shortBlurb: 'Third-party PS Remote Play for Windows',
    href: '/products/play',
    downloadUrl: '/products/games',
    engineSourceUrl: 'https://github.com/Nixani/nixani-engine',
    tags: ['Windows x64', 'Free', 'On Lotus Games', 'Third-party']
  }
};

export const PRODUCT_LIST = [PRODUCTS.lotus, PRODUCTS.games, PRODUCTS.sysinfo, PRODUCTS.play];
