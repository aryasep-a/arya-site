// Content layer: defaults live in defaults.json (single source of truth);
// at build time we try to read overrides from Cloudflare D1 (section rows),
// falling back to defaults for anything missing or on any error.
import defaults from './defaults.json';

export interface Experiment {
  id: string;
  change: string;
  valLoss: string;
  id_bpb: string;
  en_bpb: string;
  code_bpb: string;
  git_bpb: string;
  verdict: 'kept' | 'rejected' | 'baseline';
  summary: string;
}
export interface Project {
  dwg: string;
  name: string;
  desc: string;
  status: { label: string; cls: string };
  links: { label: string; href: string; color?: string }[];
  stack: string;
}
export interface TimelineItem { year: string; title: string; text: string }
export interface Contact { k: string; v: string; href: string }

export interface SiteData {
  facts: Record<string, string | number>;
  recipe: string;
  experiments: Experiment[];
  projects: Project[];
  failures: string[];
  timeline: TimelineItem[];
  contacts: Contact[];
}

const SECTIONS = ['facts', 'recipe', 'experiments', 'projects', 'failures', 'timeline', 'contacts'] as const;

const THEME_NAMES = ['noir', 'archival', 'blueprint', 'toybox', 'cartoon'] as const;
export type ThemeName = (typeof THEME_NAMES)[number];

export function isTheme(v: string): v is ThemeName {
  return (THEME_NAMES as readonly string[]).includes(v);
}

export async function getActiveTheme(): Promise<ThemeName> {
  const token = import.meta.env.CF_API_TOKEN as string | undefined;
  const account = import.meta.env.CF_ACCOUNT_ID as string | undefined;
  const ns = import.meta.env.CF_KV_NAMESPACE_ID as string | undefined;
  if (!token || !account || !ns) return 'noir';
  try {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${account}/storage/kv/namespaces/${ns}/values/active`,
      { headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(8000) }
    );
    if (!res.ok) return 'noir';
    const name = (await res.text()).trim();
    return isTheme(name) ? name : 'noir';
  } catch {
    return 'noir';
  }
}

async function fetchD1(section: (typeof SECTIONS)[number]): Promise<unknown | null> {
  const token = import.meta.env.CF_API_TOKEN as string | undefined;
  const account = import.meta.env.CF_ACCOUNT_ID as string | undefined;
  const db = import.meta.env.CF_D1_DB_ID as string | undefined;
  if (!token || !account || !db) return null;
  try {
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${account}/d1/database/${db}/query`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ sql: 'SELECT data FROM site_content WHERE section = ?1', params: [section] }),
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { success: boolean; result?: { results?: { data?: string }[] }[] };
    const row = json?.result?.[0]?.results?.[0];
    return row?.data ? JSON.parse(row.data) : null;
  } catch {
    return null;
  }
}

export async function getSiteData(): Promise<SiteData> {
  const data: SiteData = { ...(defaults as unknown as SiteData) };
  const rows = await Promise.all(
    SECTIONS.map(async (s) => [s, await fetchD1(s)] as const)
  );
  for (const [section, value] of rows) {
    if (value != null) (data as unknown as Record<string, unknown>)[section] = value;
  }
  return data;
}
