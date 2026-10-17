import { LOTUS_API_URL } from "../app/config/site";

/**
 * Release data for the website. The manifest and installers are served by the separate Lotus API
 * project (api.browselotus.net); nothing is read from this repo's disk any more.
 * Failures resolve to "no releases" so pages fall back to the previous versions page.
 */
export type Release = {
  version: string;
  /** Absolute URL of the installer on api.browselotus.net. */
  url: string;
  sha256: string;
  size: number;
  notes?: string;
  /** Last-modified time of the installer, ISO 8601. */
  date: string;
};

async function api<T>(path: string): Promise<T | undefined> {
  try {
    const res = await fetch(`${LOTUS_API_URL}${path}`, { next: { revalidate: 300 } });
    if (!res.ok) return undefined;
    return (await res.json()) as T;
  } catch {
    return undefined;
  }
}

/** All releases, newest first. Empty if there are none or the API is unreachable. */
export async function getReleases(): Promise<Release[]> {
  const data = await api<{ versions?: Release[] }>("/versions");
  return data?.versions ?? [];
}

export async function getLatestRelease(): Promise<Release | undefined> {
  const data = await api<Release>("/update");
  return data?.version && data.url ? data : undefined;
}
