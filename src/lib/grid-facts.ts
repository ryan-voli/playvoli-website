// The Grid, VOLI's volleyball trivia game: one source for /grid, the home
// page, the site FAQ and llms.txt.
//
// Every rule below is the app's own, from The Grid's guide and its page in
// app 2.0.0 (December 2026): "A new grid every Monday, Wednesday and Friday.
// Nine squares, nine guesses, 7 days to finish each one."
//
// The schedule (owner, 6 Dec 2026): Mondays, Wednesdays and Fridays from
// Monday 11 Jan 2027; a grid opens at midnight Pacific and locks 7 days later.
// The 2026 season ran daily and ended with grid 66 on 11 May 2026; the
// numbers run on into 2027.
//
// The kinds of row and column are the ones the app's guide lists today. The
// owner plans changes to them before the 2027 season: check this file against
// the guide when the season opens.
import type { Faq } from './voli-facts';

export const GRID = {
  name: 'The Grid',
  path: '/grid',
  url: 'https://playvoli.com/grid',
  squares: 9,
  guesses: 9,
  /** Days a grid stays open. */
  openDays: 7,
  days: 'Monday, Wednesday and Friday',
  returnsIso: '2027-01-11',
  returns: 'January 11, 2027',
  /** Grids played in the 2026 season. */
  played2026: 66,
} as const;

/** How to play, in four steps. */
export const GRID_STEPS = [
  { title: 'Pick a square', text: 'Each of the nine squares sits where a row meets a column. Tap any empty one.' },
  { title: 'Name a player', text: 'Search by name and pick a player who fits both the row and the column of that square.' },
  { title: 'Nine guesses', text: 'A right answer lights the square up. A wrong one stays on show, and you can try that square again, but every try uses one of your nine guesses.' },
  { title: 'Share your squares', text: 'When your guesses are gone, share your result as a grid of green and red squares, with no answers given away. Then tap any square to see every player who would have fit.' },
];

/** What a row or a column can be (the app guide's own list). */
export const GRID_CATEGORIES = [
  { title: 'A team', meta: 'The player must have played for that team.' },
  { title: 'A stat line', meta: 'The player must have met a statistical mark.' },
  { title: 'An All-Star', meta: 'The player was selected as an All-Star.' },
  { title: 'A champion', meta: 'The player won a league championship.' },
  { title: 'A draft round', meta: 'The player was drafted in that round.' },
];

/** The shape of a grid: three column heads, three row heads, each one of the
 *  kinds above. No real grid is printed here, so nothing is given away. */
export const GRID_EXAMPLE = {
  cols: ['A team', 'A stat line', 'A draft round'],
  rows: ['Another team', 'All-Star', 'League champion'],
};

/** Sharing a result. The app's Share Results sheet writes exactly this: the
 *  grid's number, the score out of nine, then the grid as three rows of
 *  squares. Green is a right answer, red a wrong one, white a square that was
 *  never answered (a second try elsewhere used its guess). No names, so nothing is given away. The grid number below
 *  is the last grid of 2026; the squares are an example. */
export const GRID_SHARE = {
  head: `VOLI · The Grid #00${GRID.played2026}`,
  score: '7/9',
  rows: ['🟩🟩🟩', '🟩🟥🟩', '🟩⬜🟩'],
  key: [
    { square: '🟩', means: 'a right answer' },
    { square: '🟥', means: 'a wrong answer' },
    { square: '⬜', means: 'a square you ran out of guesses for' },
  ],
  ways: [
    { title: 'Share', meta: 'Send it through any app on your phone: a text, a group chat, a post.' },
    { title: 'Copy', meta: 'Copy the squares and paste them wherever you like.' },
    { title: 'Share to League Chat', meta: "Post it straight into one of your fantasy leagues' chats." },
  ],
};

/** The week: the three days a new grid opens. */
export const GRID_WEEK = [
  { day: 'Mon', on: true }, { day: 'Tue', on: false }, { day: 'Wed', on: true }, { day: 'Thu', on: false },
  { day: 'Fri', on: true }, { day: 'Sat', on: false }, { day: 'Sun', on: false },
];

export const GRID_DATES = [
  { iso: '2026-05-11', when: 'May 11, 2026', what: 'The 2026 season ends', detail: `Grid ${GRID.played2026} was the last of the first season, when a new grid came out every day.`, tag: 'Done' },
  { iso: GRID.returnsIso, when: 'Jan. 11, 2027', what: 'The Grid returns', detail: 'The 2027 season opens with a fresh season leaderboard. Grid numbers carry on from 2026.', tag: 'Next' },
  { iso: '2027-01-13', when: 'From then on', what: 'Three grids a week', detail: `A new grid every ${GRID.days}. Each one stays open for ${GRID.openDays} days.` },
];

export const GRID_FAQS: Faq[] = [
  {
    id: 'what',
    q: 'What is The Grid?',
    a: `The Grid is a free volleyball trivia game in the VOLI app. Each grid is three rows by three columns, and every row and column is a category. Fill each of the ${GRID.squares} squares with a player who fits both its row and its column. You get ${GRID.guesses} guesses.`,
  },
  {
    id: 'when',
    q: 'When is there a new grid?',
    a: `From ${GRID.returns}, a new grid opens every ${GRID.days}, and each one stays open for ${GRID.openDays} days before it locks. The 2026 season ran daily and ended with grid ${GRID.played2026} in May 2026.`,
  },
  {
    id: 'guesses',
    q: 'How many guesses do I get?',
    a: `${GRID.guesses} for the whole grid, one for each square if every answer is right. A wrong guess can be tried again on the same square, but it uses one of your ${GRID.guesses}, so you will have one square you cannot guess for.`,
  },
  {
    id: 'categories',
    q: 'What are the rows and columns?',
    a: 'Each one is a category: a team the player must have played for, a statistical mark the player must have met, an All-Star selection, a league championship or a draft round.',
  },
  {
    id: 'answers',
    q: 'Can I see the right answers?',
    a: `Yes, once you are done. When your ${GRID.guesses} guesses are used, tap any square to see every player who would have been right. After a grid locks, its answers are open to everyone.`,
  },
  {
    id: 'share',
    q: 'Can I share my result?',
    a: `Yes, and it gives nothing away. When you finish, Share Results writes your grid as three rows of colored squares: green for a right answer, red for a wrong one and white for a square you ran out of guesses for, under the grid's number and your score out of ${GRID.squares}. There are no names in it, so friends can compare without seeing an answer. Send it through any app, copy it, or post it straight into a fantasy league's chat.`,
  },
  {
    id: 'late',
    q: 'What if I miss a day?',
    a: `Each grid stays open for ${GRID.openDays} days, so you can start or finish it any time in that week. Past grids stay on the page under the board, where you can review your answers or finish a grid you left incomplete.`,
  },
  {
    id: 'leaderboard',
    q: 'Is there a leaderboard?',
    a: 'Yes: one for each grid and one for the season, which starts fresh each year. Each right square is 1 point, so a perfect grid is 9.',
  },
  {
    id: 'free',
    q: 'Is The Grid free?',
    a: 'Yes. It is free in the VOLI app on iPhone and Android. You need a free VOLI account so your grids and scores can be saved.',
  },
];
