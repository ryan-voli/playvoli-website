// Ask VOLI, the search in the VOLI app: one source for /ask, the home page,
// the site FAQ and llms.txt.
//
// In the app the field simply says "Search or ask a question"; "Ask VOLI" is
// the name this site gives it (owner, 12 Dec 2026).
//
// What it answers was proven on 11 Dec 2026 by typing every example into the
// real search and checking each answer by hand: 177 kinds of question tried,
// 135 answered right. Every example below is one of those proven lines, or
// was typed into app 2.0.0 on 12 Dec 2026 for the pictures on the page.
//
// Never say the search uses AI (owner, 17 Oct 2026: the site makes no AI
// claims). It reads the question and answers from VOLI's own data.
import type { Faq } from './voli-facts';

export const ASK = {
  name: 'Ask VOLI',
  path: '/ask',
  url: 'https://playvoli.com/ask',
  /** Kinds of question proven on 11 Dec 2026. Said as "more than 130". */
  kinds: 135,
  /** College history held on the phone starts here. */
  since: 2023,
} as const;

/** How it works, in three steps. */
export const ASK_STEPS = [
  { title: 'Shake, or tap search', text: 'Shake your phone on any page, or tap the search icon on the Hub. The shake can be turned off in Accessibility.' },
  { title: 'Ask it your way', text: 'A name, a few words or a whole question: "nebraska", "top 25", "who leads the big ten in kills". Spelling does not have to be right.' },
  { title: 'Get the answer', text: 'The answer comes first: a number, a table, a match card, a comparison. Tap anything in it to open the player, team or match.' },
];

/** What you can ask, by subject. Each line is a real, proven example. */
export const ASK_GROUPS = [
  {
    id: 'players',
    title: 'Players',
    text: "A player's season, one stat with its national rank, career totals, height, class and position, or two players side by side.",
    asks: ['how many kills does harper murray have', 'harper murray kills per set', 'how tall is andi jackson', 'compare murray and colyer', 'which pros went to nebraska'],
  },
  {
    id: 'teams',
    title: 'Teams',
    text: 'A record and its splits, a roster by position, a schedule, a win streak, where a team stands in its conference or in the polls.',
    asks: ['nebraska record in five set matches', 'nebraska setters', 'how many games left for nebraska', 'where is nebraska in the big ten', 'compare nebraska and texas'],
  },
  {
    id: 'matches',
    title: 'Matches',
    text: 'What is on today, a score as it stands, where to watch, the head-to-head record and the last time two teams met.',
    asks: ['games today', 'is nebraska playing tonight', 'what channel is nebraska on', 'penn state vs wisconsin all time', 'what should i watch tonight'],
  },
  {
    id: 'tournament',
    title: 'The NCAA Tournament',
    text: 'Who is still in, who went out, one round, a team\'s road and who plays the winner.',
    asks: ['who is left', 'sweet 16', 'is nebraska still alive', 'if nebraska wins who do they play', 'where is the final four'],
  },
  {
    id: 'predictions',
    title: 'Predictions',
    text: "VOLI's chance to win for a college match, the likeliest set score, the toss-ups and the upset alerts.",
    asks: ['who will win nebraska kentucky', 'will nebraska sweep kentucky', 'toss up games', 'upset alert', 'how accurate are voli predictions'],
  },
  {
    id: 'rankings',
    title: 'Rankings and leaders',
    text: 'The AVCA poll, the VOLI Top 100, a conference table, and the leader in any stat by season, conference, position or class.',
    asks: ['top 25', 'voli top 100', 'sec standings', 'who has the most kills this season', 'best freshman'],
  },
  {
    id: 'news',
    title: 'News and podcasts',
    text: 'The latest stories, news about one team, a podcast by name, episodes about a subject, and where you left off.',
    asks: ['nebraska news', 'latest news', 'podcast about nebraska', 'new episodes', 'continue listening'],
  },
];

/** The answers captured from app 2.0.0 on 12 Dec 2026, shown on the page. */
export const ASK_SHOWN = [
  { ask: 'who leads the big ten in kills', got: 'The Big Ten kills leader with her season line, the top team, and the next four players.' },
  { ask: 'who will win nebraska penn state', got: "VOLI's chance to win for each side, the likeliest set score and the series since 2023." },
  { ask: 'compare nebraska and penn state', got: 'Both teams side by side, per set, with the better figure marked in each row.' },
  { ask: 'who is left', got: 'The teams still in the NCAA Tournament, each with its next match.' },
];

/** What it will not do, said plainly. */
export const ASK_LIMITS = [
  { title: 'It never gives an opinion', meta: 'Ask who the best player is and it names the measure it used. Ask who is better and it shows both, side by side.' },
  { title: 'It says when it does not know', meta: 'When VOLI does not hold something, the answer says so instead of guessing, and opens the nearest screen that helps.' },
  { title: 'It leaves the games alone', meta: "It never shows a fantasy price or score, a bracket pick, a Pick 'Em pick, a Grid answer or a poll tally." },
  { title: `College history starts in ${ASK.since}`, meta: `Records, streaks and head-to-head answers count matches from ${ASK.since} on, and each answer says so.` },
];

export const ASK_FAQS: Faq[] = [
  {
    id: 'what',
    q: 'What is Ask VOLI?',
    a: "Ask VOLI is the search in the VOLI app. Type a name, a few words or a whole question about NCAA Division I women's volleyball, MLV or LOVB, and the answer comes first: a stat with its national rank, a team's record, tonight's matches, a head-to-head record, a comparison of two players or teams, or VOLI's chance to win for a match.",
  },
  {
    id: 'open',
    q: 'How do I open it?',
    a: 'Shake your phone on any page of the app, or tap the search icon on the Hub. If you would rather not shake, turn Shake to Search off in the Accessibility settings.',
  },
  {
    id: 'kinds',
    q: 'What can I ask?',
    a: "More than 130 kinds of question, each checked against the real search: players (season stats, national rank, career totals, height, two players side by side), teams (records, rosters, schedules, streaks, conference place), matches (today's games, scores, where to watch, head-to-head), the NCAA Tournament (who is left, each round), VOLI's predictions, the AVCA poll and the VOLI Top 100, stat leaders, and news and podcasts.",
  },
  {
    id: 'examples',
    q: 'What does a question look like?',
    a: 'Ask the way you would say it: "who leads the big ten in kills", "is nebraska playing tonight", "who will win nebraska kentucky", "compare nebraska and texas", "who is left", "top 25". A misspelled name still finds its player.',
  },
  {
    id: 'data',
    q: 'Where do the answers come from?',
    a: "From VOLI's own data: box scores, schedules, rosters, rankings, the news feed and the Volleyball Encyclopedia. The numbers in an answer are the same ones on the player, team and match pages, and an answer opens the player, team or match it is about. College history in the search starts in 2023.",
  },
  {
    id: 'unknown',
    q: 'What happens when it does not know?',
    a: 'It says so. When VOLI does not hold what you asked for, the answer tells you plainly instead of guessing, and offers the nearest screen that helps. It never gives an opinion: asked who is best, it names the measure it used.',
  },
  {
    id: 'free',
    q: 'Is it free, and do I need an account?',
    a: 'It is free, in the VOLI app on iPhone and Android, and it works without an account. Pick your favorite teams and they come first in the results.',
  },
];
