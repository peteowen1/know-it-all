// "How it works" for each game's start screen, keyed by game id (registry.js).
// Three short parts: what you do, how it scores, and where the answers come
// from, so a player can tell why an answer counted or did not. Shown by
// GameSetup behind the "?" button; keep each part to a sentence or two.

export const HOW_IT_WORKS = {
  weekly: {
    play: 'Twenty-five questions across five rounds of five, including a weekly Themed Five or Only Connect-style Mystery Connection in Round 3. Switch between multiple choice, Recall, or Host mode to read aloud.',
    score: 'One point per right answer. Your first score each week is the one kept, so replays and Host mode do not change it. A finished paper counts towards your streak.',
    source: 'The weekend quiz question bank plus 52 handcrafted weekly theme rounds, picked deterministically from the Saturday date so everyone gets the same paper.'
  },
  quiz: {
    play: 'Choose how many questions, which categories and how hard, then answer. Multiple choice gives four options; Recall shows none, so you answer in your head and reveal; Host mode lets you read aloud with a couch scoreboard.',
    score: 'One point per right answer (or +2 / -1 on Double or Nothing tokens). Questions you miss go into the Vault to come back later, and a finished quiz counts towards your streak.',
    source: 'A bank of 4,900+ general-knowledge questions in ten categories, each with an explanation and a memory hook. Questions you have seen recently are skipped where possible, so they rarely repeat.'
  },
  daily: {
    play: 'Five questions, the same for everyone today. A new set starts at midnight where you are.',
    score: 'One point per right answer. Finishing it counts towards your streak.',
    source: 'Picked from the weekend quiz question bank using the date.'
  },
  vault: {
    play: 'Every question you have missed, brought back on a schedule. Drill the ones due today, or all of them.',
    score: 'A missed question waits 1 day, then 3, 7, 21 and 60: each right answer when it is due moves it to the next wait, and a right answer after the 60-day wait clears it from the vault. Right before it is due, the wait restarts without moving on. Wrong sends it back to the 1-day wait.',
    source: 'Your own missed questions from the weekend quiz, the Daily five and the Saturday paper.'
  },
  decks: {
    play: 'Flashcards for the lists quiz-setters love: tap a card to see the answer, and mark the ones you have mastered.',
    score: 'No score: cards you mark as mastered are kept per deck, so you can see how much of each deck you have.',
    source: 'Hand-made decks of classic quiz facts (anniversaries, birthstones and the like).'
  },
  lists: {
    play: 'Name every office holder in order. Each box shows the years in office as a clue; type a surname into any box and right answers lock in.',
    score: 'One point per name. Leaders who returned for a second term appear once for each term.',
    source: 'Wikidata lists of office holders, rebuilt with the site, so a new leader appears without anyone editing a list.'
  },
  flags: {
    play: 'Name the country from its flag. Pick from four options, or answer in your head, reveal, and mark yourself.',
    score: 'One point per right answer. Flags you miss come back more often in later rounds.',
    source: 'Every UN member and widely recognised country, from REST Countries; regions follow the UN geoscheme.'
  },
  capitals: {
    play: 'Name the capital of the country shown. Pick from four options, or answer in your head, reveal, and mark yourself.',
    score: 'One point per right answer. Capitals you miss come back more often in later rounds.',
    source: 'REST Countries, with second capitals accepted where a country has two (Bolivia, Eswatini, Sri Lanka). Regions follow the UN geoscheme.'
  },
  population: {
    play: 'Two countries: is the second higher or lower than the first? Choose what to compare: population, area, GDP or GDP a person.',
    score: 'Your run is how many you get right in a row. One miss ends it. Each measure keeps its own best run.',
    source: "World Bank population and GDP (each country's latest year), and area from REST Countries. Pairs closer than 15% are skipped as too close to call."
  },
  'first-names': {
    play: 'Name the fifteen most famous people with the first name shown. Type surnames only.',
    score: 'Your score is how much of the board you fill. Famous people beyond the fifteen count as bonus answers.',
    source: "Fame is the total views of each person's English Wikipedia page since 2016, for people who reached a monthly top 1000 or are on Wikipedia's list of the most important people. People known mainly for violent crimes, or as their victims, are left out."
  },
  'music-years': {
    play: "Fill a year's top 10 or a decade's top 20 by typing song titles, or take the multiple-choice quiz.",
    score: 'The board scores the share of songs you find. In a decade board a song ranks by its chart points summed across the years it charted.',
    source: 'Billboard Hot 100 year-end charts from 1959, via Wikipedia.'
  },
  'film-years': {
    play: "Fill a year's box-office top 10 or its Best Picture nominees by typing titles, or take the multiple-choice quiz.",
    score: 'The board scores the share of films you find.',
    source: "Each year's top 10 releases from Wikipedia's 'year in film' pages (worldwide gross from the 1980s, North American rentals in the 1970s), and Best Picture winners and nominees by film year. Before 1934 the awards ran on split seasons, so those years are labelled by the season they started in."
  },
  'tv-years': {
    play: "Fill a year's Emmy or Golden Globe winners and nominees for best drama and comedy series, or take the quiz.",
    score: 'The board scores the share of shows you find.',
    source: 'Emmy and Golden Globe lists back to the 1950s, via Wikipedia. Emmys are dated by the ceremony year, except 2023, whose ceremony was delayed to January 2024.'
  },
  vocab: {
    play: 'Pick words that mean the same, the opposite of a word, or the word for a meaning.',
    score: 'One point per right answer. Words you miss come back more often.',
    source: 'A hand-checked word list in families of related words, each with its meaning.'
  },
  connections: {
    play: 'Sixteen crisp words hide four groups of four (Mint, Cyan, Coral and Pink, easiest to hardest). Pick four that belong together; four mistakes and you are out. Right-click, hold a tile, or pick a colour dot below the board to pencil-mark tentative groups and sort them together.',
    score: 'Solved or not. Today\'s puzzle counts once a day, however often you replay it; each random puzzle counts.',
    source: '120 handcrafted NYT Connections / Only Connect-style boards covering synonyms, lateral categories, Australian culture and wordplay.'
  },
  timeline: {
    play: 'Five events. Put them in order, oldest at the top.',
    score: 'Every pair of events you have the right way round scores.',
    source: 'Number-one songs and films, Best Picture and Emmy winners, leaders taking office and famous births, from the same data as the other games. Events without a single clear year are left out.'
  },
  'year-guess': {
    play: 'Three clues from one year across world news, Australian history, music, film and sport. Pick from four years (Easy) or type the year yourself (Hard).',
    score: 'The exact year scores 10, and two fewer for every year out. In Hard mode a miss of 5+ years gets an earlier/later hint and a second try for half points.',
    source: '76 handcrafted year cards covering every year from 1950 to 2025.'
  },
  pointless: {
    play: 'Give one right answer for each category, the rarer the better.',
    score: 'Any right answer scores; the rarer it is, the more it scores, up to 100. A wrong or unlisted answer scores nothing.',
    source: 'Rarity is measured, not guessed: population for countries and capitals, Wikipedia readership for people, chart points for songs, box office for films.'
  },
  'missing-link': {
    play: 'Four clues appear one at a time, most cryptic first. Pick what links them, or toggle Recall to hide the four options and call it Only Connect style.',
    score: '4 points after one clue, down to 1 after all four. A wrong guess scores nothing.',
    source: '120 handcrafted Only Connect-style progressive links across wordplay, Australian trivia, sport, science and culture.'
  },
  'clue-ladder': {
    play: 'A fact with the answer blanked out, then a memory hook, then the question, then four options. Fill the blanks as early as you can.',
    score: '4 points on the first clue, then 3, 2, and 1 for the options. Small typos are fine, and you can leave off words like "the" or "mount".',
    source: 'The weekend quiz questions, using only those whose first clue holds the answer, after a playtest removed rounds that gave nothing to go on.'
  },
  'who-am-i': {
    play: 'A famous person in three progressive clues, cryptic to clear. Type a name or surname at any point, or wait for Clue 4 to pick from four plausible names.',
    score: '4 points on the first clue, then 3, 2, and 1 for picking from the four. A surname is enough, and small typos are fine.',
    source: '100 handcrafted Good Weekend-style biographies across Australian icons, science, history, sport, music and cinema.'
  },
  'match-curve': {
    play: 'Four famous people and four curves of how much their English Wikipedia page was read each month. Tap a name, then the curve you think is theirs; check when all four are placed.',
    score: 'One point per name on the right curve, 20 in all. Each curve has its own scale, so match the shape and when it peaked, not the height.',
    source: 'English Wikipedia monthly pageviews since 2016 for the Famous first names people with a clear peak, the top month at least five times their typical one. Why each peaked comes from the weekly Top 25 Report on Wikipedia, checked by hand. Idea from Daily Orbs.'
  },
  map: {
    play: 'A country is named: tap it on the map. One tap each, ten a round. A wrong tap says which country you hit and shows the right one in green. Pick a part of the world first; the Middle East and Central America have their own closer maps.',
    score: 'One point per country found. Countries you miss come back more often in later rounds.',
    source: 'Country outlines from Natural Earth (public domain), drawn ahead of time for each map. Countries too small to tap on a phone screen, mostly islands and microstates, are left out for now.'
  },
  'box-office': {
    play: 'The left card shows what a hit film made worldwide. Did the film on the right make more or less? A right call moves it across and brings in another film.',
    score: 'One point per right call; one miss ends the run. The first calls are easy (one film made 1.5 to 4 times the other), and they get closer as the run grows. The two films are always released within four years of each other, so the newer one is not simply the answer.',
    source: "Each year's ten highest-grossing films from 1988, from Wikipedia's \"Year in film\" pages: worldwide gross in US dollars from the first run in cinemas, not adjusted for inflation. Earlier pages give US takings only, so those years are left out."
  },
  'whos-older': {
    play: 'The left card shows the year someone was born. Is the person on the right older or younger? Older is on the left, younger on the right, like a timeline. A right call moves them across and brings in someone new.',
    score: 'One point per right call; one miss ends the run. The gap between birth years starts wide (15 to 40 years) and closes as the run grows, down to a year or two.',
    source: "The Famous first names people: the most-read on English Wikipedia since 2016, with Wikidata's birth year and Wikipedia's short description, years taken out. Two people born the same year are never paired, since only the year is known."
  },
  'odd-one-out': {
    play: 'Four answers: three share a link and one does not. Pick the odd one out.',
    score: 'One point per right pick. The answer shows the link and why the odd one does not fit.',
    source: '120 handcrafted Good Weekend-style odd-one-out puzzles across Australian trivia, science, food, geography, sport and wordplay.'
  },
  'twin-flags': {
    play: 'Two flags that look almost the same. Pick the one for the country named.',
    score: 'One point per right answer. After each round a tip says how to tell the pair apart.',
    source: 'Pairs picked by comparing the flag images pixel by pixel for colour and layout, each with a hand-written tip.'
  },
  scramble: {
    play: "Unscramble the letters into a country or a capital.",
    score: '2 points, or 1 if you use the hint, or 0 if you skip. A leading "The" and small typos are fine.',
    source: 'Country names and capitals from the flags data, with common other spellings accepted (Turkey, Kiev).'
  },
  'one-word': {
    play: 'A clue word has each letter marked: right spot, in the word but in the wrong spot, or not in the word. A letter that comes twice in the clue is marked only as many times as the answer has it. Only one word in the list fits all five marks. Type it. A wrong word can be tried again, and a word that is not in the list does not count as a guess.',
    score: 'A word is worth 3 points at the first try, 2 after one wrong guess, 1 after more, and 0 if you ask to be shown it: 15 in all. The round is timed. Today\'s five count once a day, however often you replay them; each random five counts.',
    source: 'A list of about 6,500 five-letter words (the SCOWL word lists, every spelling). Answers are common words in Australian spelling, and each puzzle is checked so that exactly one word in the list fits.'
  },
  'close-enough': {
    play: 'Five surprising real-world numbers a day. Drag the slider or type your exact estimate, then lock it in to see how close you landed.',
    score: 'Up to 100 points per question (500 max). Exact answers score 100; closer guesses score higher on a smooth proximity scale.',
    source: '100 handcrafted numeric trivia and Fermi estimation challenges across Australian landmarks, science, sport, history and world geography.'
  },
  'what-comes-4th': {
    play: 'Three clues from an ordered sequence appear one at a time. Call what comes 4th as early as you dare, using either four options or Recall mode.',
    score: '5 points after one clue, 3 after two clues, 2 after three clues (25 max). A wrong call scores 0 and reveals the rule.',
    source: '80 handcrafted Only Connect-style sequences spanning Australian history, sport, science, pop culture and wordplay.'
  }
};
