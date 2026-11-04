import { RELEASES_REPO } from "../app/config/site";

/**
 * Release data for the website, read from GitHub Releases on LotusBrowser/LotusReleases
 * (tag = version, optionally prefixed with "v"; the installer is the Setup-Lotus-<version>.exe asset).
 * Failures resolve to "no releases" so pages fall back to the previous versions page.
 */
export type Release = {
  version: string;
  /** Direct download URL of the installer asset on GitHub. */
  url: string;
  sha256: string;
  size: number;
  notes?: string;
  /** Publish time of the release, ISO 8601. */
  date: string;
};

type GhAsset = { name: string; browser_download_url: string; size: number; digest?: string | null };
type GhRelease = {
  tag_name: string;
  body?: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at?: string | null;
  created_at: string;
  assets: GhAsset[];
};

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

function compareVersions(a: string, b: string): number {
  const pa = a.split(/[.-]/).map((n) => parseInt(n, 10) || 0);
  const pb = b.split(/[.-]/).map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

function toRelease(r: GhRelease): Release | undefined {
  if (r.draft || r.prerelease) return undefined;
  const version = r.tag_name.replace(/^v/i, "");
  const asset =
    r.assets.find((a) => /^Setup-Lotus-.*\.exe$/i.test(a.name)) ??
    r.assets.find((a) => /\.exe$/i.test(a.name));
  if (!asset) return undefined;
  return {
    version,
    url: asset.browser_download_url,
    sha256: (asset.digest ?? "").replace(/^sha256:/i, ""),
    size: asset.size,
    notes: r.body?.trim() || undefined,
    date: r.published_at ?? r.created_at,
  };
}

/** All releases, newest first. Empty if there are none or GitHub is unreachable. */
export async function getReleases(): Promise<Release[]> {
  try {
    const res = await fetch(`https://api.github.com/repos/${RELEASES_REPO}/releases?per_page=100`, {
      headers,
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as GhRelease[];
    return data
      .map(toRelease)
      .filter((r): r is Release => !!r)
      .sort((a, b) => compareVersions(b.version, a.version));
  } catch {
    return [];
  }
}

export async function getLatestRelease(): Promise<Release | undefined> {
  return (await getReleases())[0];
}
