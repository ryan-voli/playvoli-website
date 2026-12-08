// The VOLI Community Rules: the same words the app shows on its Legal screen.
//
// The wording lives in data/community-rules.json and is the owner's approved
// text. That file is written by a script from the app's own copy and is never
// typed or edited here: to change a word, change the app's document and
// export it again, so the app and the site cannot drift.
//
// The stored text is formatted here and never edited. Every word comes out as
// it is stored, escaped, with these marks turned into HTML:
//   - **words** are bold, and a list item or paragraph may open with one;
//   - `x` is a literal character;
//   - an email address becomes a mailto link;
//   - "Terms of Use" links to /terms.
import doc from '../data/community-rules.json';

export interface RulesText {
  type: 'text';
  text: string;
}
export interface RulesList {
  type: 'list';
  ordered: boolean;
  items: string[];
}
/** The first column names each row; a cell may be empty. */
export interface RulesTable {
  type: 'table';
  columns: string[];
  rows: string[][];
}
export type RulesBlock = RulesText | RulesList | RulesTable;

export interface RulesSection {
  title: string;
  blocks: RulesBlock[];
}

export interface CommunityRules {
  title: string;
  /** The day this wording was approved, as printed: "December 8, 2026". */
  updated: string;
  version: number;
  shortTitle: string;
  intro: string;
  /** The seven short rules: the rule, then the line under it (which may be empty). */
  short: { lead: string; detail: string }[];
  outro: string;
  sections: RulesSection[];
}

export const COMMUNITY_RULES = doc as CommunityRules;
export const RULES_PATH = '/community-rules';

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** "December 8, 2026" as "2026-12-08", for structured data. Anything else gives nothing. */
export function isoDate(printed: string): string | undefined {
  const m = printed.trim().match(/^([A-Za-z]+) (\d{1,2}), (\d{4})$/);
  const month = m ? MONTHS.indexOf(m[1].toLowerCase()) + 1 : 0;
  if (!m || !month) return undefined;
  return `${m[3]}-${String(month).padStart(2, '0')}-${m[2].padStart(2, '0')}`;
}

/** A section's address on the page: "Threads and polls" is #threads-and-polls. */
export const rulesSlug = (s: string) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

/** One run of the stored text as inline HTML. */
export function rulesInline(text: string): string {
  return escape(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(EMAIL, (m) => `<a href="mailto:${m}">${m}</a>`)
    .replace(/Terms of Use/g, '<a href="/terms">Terms of Use</a>');
}

/** What a column says about its cells, from its heading: drawn as a small mark, never as coloured text. */
export function columnKind(label: string): 'no' | 'ok' | 'fig' | undefined {
  if (label === 'Not allowed') return 'no';
  if (label === 'Still fine' || label === 'Fine') return 'ok';
  if (label === 'Points') return 'fig';
  return undefined;
}
