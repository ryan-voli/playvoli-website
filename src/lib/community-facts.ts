// The VOLI Community: one source for /community, the home page, the site FAQ
// and llms.txt.
//
// The limits and the points come straight out of the Community Rules
// (data/community-rules.json, the owner's approved wording), so this page can
// never say a different number from the rules. Everything else is how the app
// works in 2.0.0 (December 2026). The Fan Rankings calendar was read from the
// VOLI database on 12 Dec 2026.
import { COMMUNITY_RULES, RULES_PATH, type RulesTable } from './community-rules';
import type { Faq } from './voli-facts';

export const COMMUNITY = {
  name: 'Community',
  path: '/community',
  url: 'https://playvoli.com/community',
  rulesPath: RULES_PATH,
} as const;

/** A table of the Community Rules, by its section's title. A missing table
 *  stops the build: this page must never print a rule the rules do not hold. */
function rulesTable(section: string): RulesTable {
  const found = COMMUNITY_RULES.sections
    .find((s) => s.title === section)
    ?.blocks.find((b): b is RulesTable => b.type === 'table');
  if (!found) throw new Error(`community-facts: the Community Rules have no table under "${section}"`);
  return found;
}

/** What you do, the points, the detail: the Community Rules' own table. */
export const POINTS = rulesTable('Community points');
/** What, and its limit: the Community Rules' own table. */
export const LIMITS = rulesTable('Threads and polls');

const limit = (what: string) => {
  const row = LIMITS.rows.find((r) => r[0] === what);
  if (!row) throw new Error(`community-facts: the Community Rules have no limit for "${what}"`);
  return row[1];
};
const points = (what: string) => {
  const row = POINTS.rows.find((r) => r[0] === what);
  if (!row) throw new Error(`community-facts: the Community Rules have no points for "${what}"`);
  return row[1];
};

/** The four kinds of thread. */
export const THREAD_KINDS = [
  { title: 'League threads', meta: 'One official thread each for NCAA, MLV and LOVB, pinned by default. This is where the whole league talks.' },
  { title: 'Member threads', meta: `Any signed-in member can start a thread about NCAA, MLV or LOVB: ${limit('New threads').toLowerCase()}.` },
  { title: 'Game threads', meta: 'A thread tied to one match and named after it. There is one per match: if it already exists, you are taken to it.' },
  { title: 'Fantasy league threads', meta: 'Every fantasy league has its own private thread, open only to its members and pinned for them by default.' },
];

/** How to take part, in four steps. */
export const COMMUNITY_STEPS = [
  { title: 'Pick your league', text: 'Filter the Community page to NCAA, MLV, LOVB or your fantasy leagues. Your pinned threads sit at the top.' },
  { title: 'Join a thread', text: 'Post, quote a reply, react, add a GIF. Threads update live while you read, and the app keeps your place.' },
  { title: 'Vote in the polls', text: 'Official polls sit in their own row above the threads. Rank every team in the weekly Fan Rankings, or answer a one-tap poll.' },
  { title: 'Earn your points', text: 'Posts, reactions to your posts and official poll votes add up to your community points, shown under your photo and on your profile.' },
];

/** The official Fan Rankings: when each one is open. */
export const FAN_RANKINGS_DATES = [
  { iso: '2026-12-15', when: 'To Dec. 15, 2026', what: 'LOVB Preseason Fan Rankings', detail: 'Rank all the LOVB teams before the season opens on Dec. 16.' },
  { iso: '2026-12-21', when: 'Dec. 21, 2026', what: 'LOVB Fan Rankings, Week 1', detail: 'Then every Monday through the regular season.' },
  { iso: '2027-01-06', when: 'To Jan. 6, 2027', what: 'MLV Preseason Fan Rankings', detail: 'Rank all the MLV teams before the season opens on Jan. 7.' },
  { iso: '2027-01-11', when: 'Jan. 11, 2027', what: 'MLV Fan Rankings, Week 1', detail: 'Then every Monday through the regular season.' },
];

/** What a public profile shows (the Community Rules, "Your public profile"). */
export const PROFILE_PARTS = [
  { value: 'Points', label: 'your community points, and where they came from' },
  { value: 'Teams', label: 'your favorite teams' },
  { value: 'Badges', label: 'the badges you have earned in VOLI' },
];

export const COMMUNITY_FAQS: Faq[] = [
  {
    id: 'what',
    q: 'What is the VOLI Community?',
    a: "The Community is the part of the VOLI app where volleyball fans talk: threads and polls about NCAA Division I women's volleyball, MLV and LOVB. There is an official thread for each league, threads that members start, a thread for a match, a private thread for every fantasy league, and official polls such as the weekly MLV and LOVB Fan Rankings.",
  },
  {
    id: 'free',
    q: 'Is it free, and who can post?',
    a: 'It is free, in the VOLI app on iPhone and Android. Anyone with a free VOLI account can post, react, vote and start threads and polls. VOLI is for people 13 and older.',
  },
  {
    id: 'start',
    q: 'Can I start my own thread or poll?',
    a: `Yes. Any signed-in member can start a thread or a poll about NCAA, MLV or LOVB: new threads are limited to ${limit('New threads').toLowerCase()} and new polls to ${limit('New polls').toLowerCase()}. A poll takes ${limit('Poll answers').toLowerCase()}, and runs from ${limit('Poll length').toLowerCase()}.`,
  },
  {
    id: 'fan-rankings',
    q: 'What are the MLV and LOVB Fan Rankings?',
    a: 'Official weekly polls where fans rank every team in a pro league, from first to last. Each league has a preseason ranking and then one every Monday of its regular season, open all day from midnight Eastern to midnight Pacific. It is one ballot per account, you can change it until the poll closes, and the result stays hidden until then. LOVB Week 1 is December 21, 2026 and MLV Week 1 is January 11, 2027.',
  },
  {
    id: 'points',
    q: 'What are community points?',
    a: `Points show how much a member adds to the conversation. A vote in an official poll is ${points('Vote in an official poll')}, a post in a thread is ${points('Post in a thread')}, a reaction to your post is ${points('Someone reacts to your post')}, and starting a thread or poll that takes off is ${points('Start a thread or poll that takes off')} once it has 5 posts from other people. A thumbs down on your post takes 1 away. Points are for recognition only and have no cash value.`,
  },
  {
    id: 'profile',
    q: 'What does my profile show?',
    a: 'Signed-in members can open your profile from your name or photo. It shows your username, photo, community points and where they came from, your favorite teams and your badges.',
  },
  {
    id: 'game-threads',
    q: 'Is there a thread for every match?',
    a: 'A member can start a game thread for any match, and there is only ever one per match: it is named after the match, and if it already exists you are taken to it.',
  },
  {
    id: 'rules',
    q: 'What are the rules, and who moderates?',
    a: "Seven short rules cover almost everything: go after the play, never the person; no harassment, hate, threats or sexual content; players, coaches and officials are real people; no spam, ads, betting promotion or scams; one account each. Members can report a post or block a member, and VOLI's moderators can remove posts, mute and close accounts. The full rules are at playvoli.com/community-rules.",
  },
];
