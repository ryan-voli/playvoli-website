// VOLI Pick 'Em: one source for /pickem, the home page, the site FAQ and
// llms.txt, so a rule or a number can never differ between pages.
//
// Every rule below is the app's own wording, from its Pick 'Em guide and the
// rules behind the page's info button (app 2.0.0, December 2026). Change the
// app first, then this file.
//
// Counted from the VOLI database on 12 Dec 2026: the 2027 schedule holds 110
// LOVB and 156 MLV regular-season matches. LOVB opens on Wednesday 16 Dec
// 2026 (8 p.m. Eastern) and MLV on Thursday 7 Jan 2027 (7 p.m. Eastern).
import type { Faq } from './voli-facts';

export const PICKEM = {
  name: "Pick 'Em",
  path: '/pickem',
  url: 'https://playvoli.com/pickem',
  season: '2027',
  /** Regular-season matches on the schedule. All-star matches, playoffs and championships are added as they are announced. */
  matchesLovb: 110,
  matchesMlv: 156,
  matches: 266,
  /** Days before a match that its picks open. */
  openDays: 7,
  /** A match added later than this many hours before its start is left out. */
  lateHours: 12,
  /** Points one match can pay. */
  maxPoints: 2,
  /** Characters in a group's code, and how many groups one person can be in. */
  codeLength: 6,
  maxGroups: 10,
} as const;

/** How to play, in four steps (Steps takes two to four). */
export const PICKEM_STEPS = [
  { title: 'Pick the winner', text: "Every MLV and LOVB match is on the list. Tap the team you think wins. A match opens for picks 7 days before it starts." },
  { title: 'Then pick the sets', text: 'Call how long it goes: 3, 4 or 5 sets. Two calls a match, and that is the whole game.' },
  { title: 'Change your mind', text: 'Both picks are yours to change as often as you like until the match locks: at its scheduled start, or when it goes live if that comes first.' },
  { title: 'Climb the leaderboards', text: 'A right winner is 1 point and the right set count is 1 more. Your points count for the whole season, for each league and in every group you join.' },
];

/** One match, three picks: what each one scores. The match ended 3 sets to 1. */
export const PICKEM_EXAMPLE = [
  { pick: 'The winner, in 4 sets', result: 'Right winner, right sets', points: '2' },
  { pick: 'The winner, in 3 sets', result: 'Right winner, wrong sets', points: '1' },
  { pick: 'The other team, in 4 sets', result: 'Wrong winner, so the sets do not count', points: '0' },
];

/** The rules, as the app states them. */
export const PICKEM_RULES = [
  { title: 'The whole season counts', meta: 'The regular season, and the all-star matches, playoffs and championships as they are announced.' },
  { title: 'Picks open 7 days out', meta: 'A match opens for picks 7 days before it starts. A match announced later than that opens as soon as it is on the schedule.' },
  { title: 'Picks lock at the start', meta: 'At the scheduled start time, or when the match goes live if that comes first. Until then you can change them as often as you like.' },
  { title: 'Late additions are left out', meta: "A match added less than 12 hours before it starts is not part of Pick 'Em." },
  { title: 'Cancelled matches', meta: 'A match that is cancelled scores nothing for anyone.' },
  { title: 'Your picks stay yours', meta: 'Nobody else sees what you picked. Once a match locks, its card shows how everyone split between the two teams.' },
];

/** When the season's matches are played. */
export const PICKEM_DATES = [
  { iso: '2026-12-16', when: 'Dec. 16, 2026', what: 'LOVB opens', detail: `The first of ${PICKEM.matchesLovb} LOVB regular-season matches.` },
  { iso: '2027-01-07', when: 'Jan. 7, 2027', what: 'MLV opens', detail: `The first of ${PICKEM.matchesMlv} MLV regular-season matches.` },
  { iso: '2027-04-11', when: 'April 2027', what: 'The regular seasons end', detail: 'LOVB on April 11 and MLV on April 24. Playoffs and championships are added as the leagues announce them.' },
];

export const PICKEM_FAQS: Faq[] = [
  {
    id: 'what',
    q: "What is VOLI Pick 'Em?",
    a: `Pick 'Em is a free pick 'em game for pro volleyball in the VOLI app. For every MLV and LOVB match of the ${PICKEM.season} season you make two calls: who wins, and whether it takes 3, 4 or 5 sets. A right winner is worth 1 point and the right set count is worth 1 more.`,
  },
  {
    id: 'free',
    q: "Is Pick 'Em free?",
    a: "Yes. Pick 'Em is free to play in the VOLI app on iPhone and Android, with no entry fee and no purchase. It is played for points and your place on the leaderboard. You need a free VOLI account so your picks can be saved.",
  },
  {
    id: 'matches',
    q: 'Which matches can I pick?',
    a: `Every match of the ${PICKEM.season} MLV and LOVB seasons: ${PICKEM.matchesLovb} LOVB and ${PICKEM.matchesMlv} MLV regular-season matches, and the all-star matches, playoffs and championships as they are announced. A match added less than ${PICKEM.lateHours} hours before it starts is left out.`,
  },
  {
    id: 'open-lock',
    q: 'When do picks open and lock?',
    a: `A match opens for picks ${PICKEM.openDays} days before it starts, and a match announced later than that opens as soon as it is on the schedule. Picks lock at the scheduled start time, or when the match goes live if that comes first. Until then you can change them as often as you like.`,
  },
  {
    id: 'scoring',
    q: "How is Pick 'Em scored?",
    a: `A right winner is worth 1 point. A right set count is worth 1 more, but only when the winner is right too, so one match pays 0, 1 or ${PICKEM.maxPoints} points. Miss the winner and the match scores nothing, whatever you said for the sets. A cancelled match scores nothing for anyone.`,
  },
  {
    id: 'leaderboards',
    q: 'What leaderboards are there?',
    a: 'One for the whole season, one for MLV and one for LOVB, and one for every group you are in. Each shows points and how often each player has been right.',
  },
  {
    id: 'groups',
    q: "Can I play Pick 'Em with friends?",
    a: `Yes. Make a group in the app and share its ${PICKEM.codeLength}-character code or its invite link. A group can be any size, you can be in up to ${PICKEM.maxGroups} groups, and groups take new members until the season ends. Each group has its own leaderboard.`,
  },
  {
    id: 'private',
    q: 'Can other people see my picks?',
    a: 'No. Leaderboards show names, points and accuracy, never the picks themselves. Once a match locks, its card shows how everyone split between the two teams.',
  },
  {
    id: 'college',
    q: "Is there a pick 'em for college volleyball?",
    a: "This game covers the two U.S. pro leagues, MLV and LOVB. For the college game, VOLI runs the College Volleyball Bracket Challenge, a free bracket game for the NCAA Division I women's volleyball tournament, each December: playvoli.com/bracket.",
  },
];
