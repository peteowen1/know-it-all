// Weekly Themed Five rounds (19-36 of 52) for The Saturday Paper.
// Alternates between named themes (`kind: 'theme'`) and Only Connect / Saturday Quiz Time
// style mystery connection rounds (`kind: 'mystery'`, where Q5 asks what links Q1-Q4).

export const WEEKLY_THEMES_B = [
  {
    id: 'straits_and_canals',
    kind: 'theme',
    title: 'World straits & canals',
    blurb: 'Five famous narrow waterways linking oceans and seas.',
    questions: [
      {
        id: 'wt_str_1', category: 'geography', difficulty: 'easy',
        question: 'Which notoriously choppy stretch of water separates mainland Australia from Tasmania?',
        answer: 'Bass Strait',
        distractors: ['Torres Strait', 'Cook Strait', 'Investigator Strait'],
        explanation: 'Named after surgeon-explorer George Bass in 1798, it is shallow enough to whip up steep, dangerous swells.',
        hook: 'George Bass proved Tasmania was an island via Bass Strait.'
      },
      {
        id: 'wt_str_2', category: 'geography', difficulty: 'easy',
        question: 'Which 82-kilometre artificial waterway opened in 1914 to save ships the perilous voyage around Cape Horn?',
        answer: 'Panama Canal',
        distractors: ['Suez Canal', 'Kiel Canal', 'Corinth Canal'],
        explanation: 'Its series of locks lifts ships 26 metres up to Gatun Lake before lowering them to the opposite ocean.',
        hook: 'Locks lift ships through the Panama Canal.'
      },
      {
        id: 'wt_str_3', category: 'geography', difficulty: 'medium',
        question: 'Which narrow channel separates southern Spain from Morocco, linking the Atlantic and Mediterranean?',
        answer: 'Strait of Gibraltar',
        distractors: ['Strait of Messina', 'Strait of Hormuz', 'Strait of Dover'],
        explanation: 'At its narrowest point, Europe and Africa are barely 14 kilometres apart across the Strait of Gibraltar.',
        hook: 'Just 14 km separate Europe and Africa at Gibraltar.'
      },
      {
        id: 'wt_str_4', category: 'world_leaders', difficulty: 'medium',
        question: 'Which Egyptian waterway was blocked for six days in March 2021 when the container ship Ever Given ran aground?',
        answer: 'Suez Canal',
        distractors: ['Strait of Malacca', 'Bab-el-Mandeb', 'Dardanelles'],
        explanation: 'Opened in 1869, the lock-free Suez Canal carries roughly 12 percent of global seaborne trade.',
        hook: 'Ever Given wedged itself sideways across the Suez Canal.'
      },
      {
        id: 'wt_str_5', category: 'geography', difficulty: 'hard',
        question: 'Which narrow strait cuts straight through Istanbul, separating its European and Asian halves?',
        answer: 'Bosporus',
        distractors: ['Dardanelles', 'Kerch Strait', 'Strait of Otranto'],
        explanation: 'Connecting the Black Sea to the Sea of Marmara, the Bosporus is the world\'s narrowest international shipping strait.',
        hook: 'Cross the Bosporus in Istanbul and you change continents.'
      }
    ]
  },
  {
    id: 'mystery_sins',
    kind: 'mystery',
    title: 'Seven deadly sins',
    blurb: 'Four clues from wildlife, books and film with a moral twist.',
    questions: [
      {
        id: 'wt_msin_1', category: 'science', difficulty: 'easy',
        question: 'What is the traditional collective noun for a social group of lions?',
        answer: 'Pride',
        distractors: ['Pack', 'Coalition', 'Troop'],
        explanation: 'A lion pride typically consists of related females, their cubs and a small coalition of resident males.',
        hook: 'Lions live in a pride.'
      },
      {
        id: 'wt_msin_2', category: 'science', difficulty: 'easy',
        question: 'Which upside-down Central and South American tree mammal moves so slowly that algae grow in its fur?',
        answer: 'Sloth',
        distractors: ['Anteater', 'Loris', 'Koala'],
        explanation: 'The algae give sloths greenish camouflage in the rainforest canopy and even host tiny moths.',
        hook: 'Sloths are slow enough to grow algae in their coats.'
      },
      {
        id: 'wt_msin_3', category: 'arts_lit', difficulty: 'easy',
        question: 'Which word completes the title of John Steinbeck\'s Pulitzer-winning Dust Bowl novel: The Grapes of ___?',
        answer: 'Wrath',
        distractors: ['Sorrow', 'Dust', 'Fury'],
        explanation: 'Steinbeck\'s wife Carol suggested the title from a line in The Battle Hymn of the Republic.',
        hook: 'Steinbeck wrote The Grapes of Wrath.'
      },
      {
        id: 'wt_msin_4', category: 'pop_culture', difficulty: 'easy',
        question: 'In the 1987 film Wall Street, corporate raider Gordon Gekko famously declares that "___ is good". What word?',
        answer: 'Greed',
        distractors: ['Cash', 'Debt', 'Risk'],
        explanation: 'Michael Douglas won the Best Actor Oscar for playing Gekko; the speech was inspired by real raider Ivan Boesky.',
        hook: 'Gordon Gekko\'s infamous line: "Greed is good."'
      },
      {
        id: 'wt_msin_5', category: 'mythology', difficulty: 'easy',
        question: 'What connects Pride, Sloth, Wrath and Greed?',
        answer: 'Seven deadly sins',
        distractors: ['Four horsemen of the Apocalypse', 'Stages of grief', 'Shakespearean tragedies'],
        explanation: 'Alongside envy, gluttony and lust, they make up the classical Christian list of seven deadly sins.',
        hook: 'Pride, sloth, wrath and greed are four of the seven deadly sins.'
      }
    ]
  },
  {
    id: 'cinema_1990s',
    kind: 'theme',
    title: '1990s cinema',
    blurb: 'Five landmark films from a golden decade at the movies.',
    questions: [
      {
        id: 'wt_90s_1', category: 'pop_culture', difficulty: 'easy',
        question: 'Which 1993 Steven Spielberg blockbuster pioneered photorealistic CGI dinosaurs on Isla Nublar?',
        answer: 'Jurassic Park',
        distractors: ['The Lost World', 'Twister', 'Independence Day'],
        explanation: 'Despite dominating the cultural memory, dinosaurs actually appear on screen for only about 15 minutes of the film.',
        hook: 'Fifteen minutes of dinosaurs made Jurassic Park unforgettable.'
      },
      {
        id: 'wt_90s_2', category: 'pop_culture', difficulty: 'easy',
        question: 'Which 1994 Quentin Tarantino film won the Palme d\'Or at Cannes and made a "Royale with Cheese" famous?',
        answer: 'Pulp Fiction',
        distractors: ['Reservoir Dogs', 'Jackie Brown', 'True Romance'],
        explanation: 'Its non-linear script revitalised John Travolta\'s career and became a touchstone of independent cinema.',
        hook: 'Because of the metric system: Pulp Fiction.'
      },
      {
        id: 'wt_90s_3', category: 'pop_culture', difficulty: 'easy',
        question: 'Which 1999 sci-fi hit shot largely in Sydney introduced "bullet time" and the choice of red pill or blue pill?',
        answer: 'The Matrix',
        distractors: ['Dark City', 'Gattaca', 'Blade Runner'],
        explanation: 'Sydney\'s Martin Place fountain and CBD streets doubled for the unnamed simulated metropolis.',
        hook: 'The Matrix turned Sydney\'s CBD into a simulated city.'
      },
      {
        id: 'wt_90s_4', category: 'pop_culture', difficulty: 'medium',
        question: 'Which 1993 black-and-white historical drama was adapted from Australian author Thomas Keneally\'s Booker-winning book?',
        answer: 'Schindler\'s List',
        distractors: ['The Pianist', 'Life Is Beautiful', 'The English Patient'],
        explanation: 'Keneally stumbled upon Oskar Schindler\'s story while buying a briefcase in a Beverly Hills luggage shop owned by a survivor.',
        hook: 'Thomas Keneally\'s book became Schindler\'s List.'
      },
      {
        id: 'wt_90s_5', category: 'pop_culture', difficulty: 'medium',
        question: 'In which 1996 Coen brothers crime comedy did Frances McDormand win her first Oscar as pregnant police chief Marge Gunderson?',
        answer: 'Fargo',
        distractors: ['The Big Lebowski', 'Miller\'s Crossing', 'No Country for Old Men'],
        explanation: 'Despite its deadpan opening card claiming "This is a true story", the entire plot was invented by Joel and Ethan Coen.',
        hook: 'Fargo\'s "true story" opening card was pure Coen brothers mischief.'
      }
    ]
  },
  {
    id: 'mystery_afl_clubs',
    kind: 'mystery',
    title: 'AFL club nicknames',
    blurb: 'Four everyday words that clash every winter weekend.',
    questions: [
      {
        id: 'wt_mafl_1', category: 'science', difficulty: 'easy',
        question: 'Which black-and-white Australian songbird is notorious for swooping cyclists during spring nesting season?',
        answer: 'Magpie',
        distractors: ['Currawong', 'Butcherbird', 'Peewee'],
        explanation: 'Only a small minority of nesting males swoop — and magpies can remember individual human faces for years.',
        hook: 'Zip-ties on bike helmets: magpie season.'
      },
      {
        id: 'wt_mafl_2', category: 'mythology', difficulty: 'easy',
        question: 'Which word for a malevolent spirit comes from the ancient Greek "daimon", originally meaning a guiding spirit?',
        answer: 'Demon',
        distractors: ['Wraith', 'Goblin', 'Banshee'],
        explanation: 'Socrates spoke fondly of his personal "daimonion" warning him away from bad decisions.',
        hook: 'Greek "daimon" evolved into demon.'
      },
      {
        id: 'wt_mafl_3', category: 'mythology', difficulty: 'easy',
        question: 'What title is conferred on a deceased person formally canonised by the Catholic Church?',
        answer: 'Saint',
        distractors: ['Martyr', 'Prophet', 'Friar'],
        explanation: 'Mary MacKillop became Australia\'s first canonised saint in 2010.',
        hook: 'Canonisation makes a saint.'
      },
      {
        id: 'wt_mafl_4', category: 'arts_lit', difficulty: 'easy',
        question: 'Which domestic animal inspired T.S. Eliot\'s Old Possum\'s Book of Practical ___ and Andrew Lloyd Webber\'s smash musical?',
        answer: 'Cat',
        distractors: ['Dog', 'Horse', 'Owl'],
        explanation: 'Eliot originally wrote the playful poems in letters to his godchildren in the 1930s.',
        hook: 'Old Possum wrote about practical cats.'
      },
      {
        id: 'wt_mafl_5', category: 'sports', difficulty: 'easy',
        question: 'What connects Magpie, Demon, Saint and Cat?',
        answer: 'AFL club nicknames',
        distractors: ['Characters in The Wizard of Oz', 'NRL club mascots', 'Famous Melbourne Cup winners'],
        explanation: 'Collingwood Magpies, Melbourne Demons, St Kilda Saints and Geelong Cats are four Victorian AFL clubs.',
        hook: 'Collingwood, Melbourne, St Kilda and Geelong.'
      }
    ]
  },
  {
    id: 'animals_in_idioms',
    kind: 'theme',
    title: 'Animals in idioms',
    blurb: 'Five creatures that escaped zoology and took over English.',
    questions: [
      {
        id: 'wt_idiom_1', category: 'language', difficulty: 'easy',
        question: 'Which expression for fake, insincere grief comes from an old myth that a reptile weeps while eating its prey?',
        answer: 'Crocodile tears',
        distractors: ['Alligator sighs', 'Viper sobs', 'Turtle grief'],
        explanation: 'Crocodiles really do produce tears while feeding — not from remorse, but from air forced past their tear glands.',
        hook: 'Fake remorse is crocodile tears.'
      },
      {
        id: 'wt_idiom_2', category: 'language', difficulty: 'easy',
        question: 'Which phrase for a misleading clue was popularised in 1807 by journalist William Cobbett?',
        answer: 'Red herring',
        distractors: ['Blue kipper', 'Dead salmon', 'Wild trout'],
        explanation: 'Cobbett told a story about dragging a strong-smelling smoked kipper across a fox trail to throw hounds off the scent.',
        hook: 'A pungent smoked fish throws hounds off the trail: red herring.'
      },
      {
        id: 'wt_idiom_3', category: 'language', difficulty: 'medium',
        question: 'Which racing phrase for an unexpected contender was first popularised in a Benjamin Disraeli novel?',
        answer: 'Dark horse',
        distractors: ['Black sheep', 'Long shot', 'Trojan horse'],
        explanation: 'In The Young Duke (1831), a little-known horse nobody backed surges through to win the race.',
        hook: 'Disraeli\'s 1831 novel put "dark horse" on the map.'
      },
      {
        id: 'wt_idiom_4', category: 'language', difficulty: 'medium',
        question: 'Which phrase for a hugely expensive possession you cannot afford to keep derives from sacred royal gifts in old Siam?',
        answer: 'White elephant',
        distractors: ['Golden goose', 'Sacred cow', 'Albatross'],
        explanation: 'Legend says Thai monarchs gifted rare albino elephants to disfavoured courtiers, who went broke paying for their upkeep.',
        hook: 'Costly to keep and impossible to refuse: a white elephant.'
      },
      {
        id: 'wt_idiom_5', category: 'language', difficulty: 'medium',
        question: 'Which word for someone unfairly blamed for others\' sins comes from William Tyndale\'s 1530 translation of Leviticus?',
        answer: 'Scapegoat',
        distractors: ['Fall guy', 'Whipping boy', 'Judas goat'],
        explanation: 'Tyndale coined "scapegoat" (escape goat) for the ritual goat symbolically loaded with the community\'s sins and sent into the desert.',
        hook: 'Tyndale\'s "escape goat" became scapegoat.'
      }
    ]
  },
  {
    id: 'mystery_shakespeare',
    kind: 'mystery',
    title: 'Shakespeare plays',
    blurb: 'Four clues from weather, villages and board games that meet at the Globe.',
    questions: [
      {
        id: 'wt_mshak_1', category: 'language', difficulty: 'easy',
        question: 'Which literary word for a violent windstorm appears in the idiom "a ___ in a teapot"?',
        answer: 'Tempest',
        distractors: ['Squall', 'Gale', 'Cyclone'],
        explanation: 'Cicero used a Latin forerunner of the phrase in 52 BC — "waves in a ladle".',
        hook: 'A tempest in a teapot.'
      },
      {
        id: 'wt_mshak_2', category: 'geography', difficulty: 'easy',
        question: 'What is the traditional British term for a tiny rural settlement smaller than a village and lacking its own church?',
        answer: 'Hamlet',
        distractors: ['Parish', 'Shire', 'Borough'],
        explanation: 'Borrowed from Old French "hamelet", a diminutive of "ham" (home), still seen in place names like Nottingham.',
        hook: 'Smaller than a village: a hamlet.'
      },
      {
        id: 'wt_mshak_3', category: 'pop_culture', difficulty: 'medium',
        question: 'Which classic 8x8 black-and-white disc-flipping strategy game is marketed with the slogan "A minute to learn, a lifetime to master"?',
        answer: 'Othello',
        distractors: ['Go', 'Backgammon', 'Draughts'],
        explanation: 'Goro Hasegawa patented modern Othello in Japan in 1971, naming it after the dramatic reversals of fortune in the play.',
        hook: 'Flipping black and white discs: Othello.'
      },
      {
        id: 'wt_mshak_4', category: 'mythology', difficulty: 'medium',
        question: 'What is the traditional name for the evening of 5 January, marking the end of the twelve days of Christmas?',
        answer: 'Twelfth Night',
        distractors: ['Candlemas', 'Boxing Night', 'Epiphany Eve'],
        explanation: 'Historically a night of feasts and inverted social roles when a "Lord of Misrule" presided over the revels.',
        hook: '5 January is Twelfth Night, the close of Christmas.'
      },
      {
        id: 'wt_mshak_5', category: 'arts_lit', difficulty: 'easy',
        question: 'What connects Tempest, Hamlet, Othello and Twelfth Night?',
        answer: 'Shakespeare plays',
        distractors: ['Verdi operas', 'Charles Dickens novels', 'Poems by Keats'],
        explanation: 'The Tempest, Hamlet, Othello and Twelfth Night are four of William Shakespeare\'s most famous plays.',
        hook: 'Four staples of the First Folio: Shakespeare plays.'
      }
    ]
  },
  {
    id: 'olympic_moments',
    kind: 'theme',
    title: 'Olympic moments',
    blurb: 'Five unforgettable athletes who defined an Olympic Games.',
    questions: [
      {
        id: 'wt_oly_1', category: 'sports', difficulty: 'easy',
        question: 'Which sprinter lit the Sydney 2000 Olympic cauldron and won the 400m gold ten nights later in a hooded green-and-gold bodysuit?',
        answer: 'Cathy Freeman',
        distractors: ['Nova Peris', 'Betty Cuthbert', 'Sally Pearson'],
        explanation: 'More than 112,000 fans packed Stadium Australia to watch Freeman win in 49.11 seconds.',
        hook: 'Cathy Freeman carried Sydney 2000 on her shoulders.'
      },
      {
        id: 'wt_oly_2', category: 'sports', difficulty: 'easy',
        question: 'Which American sprinter and long jumper won four gold medals at the 1936 Berlin Games?',
        answer: 'Jesse Owens',
        distractors: ['Carl Lewis', 'Jim Thorpe', 'Bob Beamon'],
        explanation: 'Owens swept the 100m, 200m, long jump and 4x100m relay, befriending German rival Luz Long in the long jump pit.',
        hook: 'Four golds in Berlin 1936: Jesse Owens.'
      },
      {
        id: 'wt_oly_3', category: 'sports', difficulty: 'easy',
        question: 'Which 14-year-old Romanian gymnast earned the first perfect 10.0 in Olympic history at Montreal 1976?',
        answer: 'Nadia Comaneci',
        distractors: ['Olga Korbut', 'Mary Lou Retton', 'Simone Biles'],
        explanation: 'The Omega scoreboard could only display three digits, so her historic score flashed up as "1.00".',
        hook: 'Nadia Comaneci literally broke the scoreboard with a 10.0.'
      },
      {
        id: 'wt_oly_4', category: 'sports', difficulty: 'easy',
        question: 'Which Australian short-track speed skater won Salt Lake City 2002 gold after all four rivals crashed on the final corner?',
        answer: 'Steven Bradbury',
        distractors: ['Alisa Camplin', 'Torah Bright', 'Dale Begg-Smith'],
        explanation: 'Bradbury\'s deliberate strategy of staying behind the tangle gave Australia the phrase "doing a Bradbury".',
        hook: 'Last man standing in Salt Lake City: Steven Bradbury.'
      },
      {
        id: 'wt_oly_5', category: 'sports', difficulty: 'easy',
        question: 'Which Jamaican sprinter won the Olympic 100m and 200m double at three consecutive Games (2008, 2012 and 2016)?',
        answer: 'Usain Bolt',
        distractors: ['Yohan Blake', 'Asafa Powell', 'Donovan Bailey'],
        explanation: 'Bolt still holds both world records: 9.58 seconds for 100m and 19.19 seconds for 200m, set in Berlin in 2009.',
        hook: 'Three straight Olympic sprint doubles: Usain Bolt.'
      }
    ]
  },
  {
    id: 'mystery_before_ball',
    kind: 'mystery',
    title: 'Words before "ball"',
    blurb: 'Four solid clues with a round wordplay punchline.',
    questions: [
      {
        id: 'wt_mball_1', category: 'science', difficulty: 'easy',
        question: 'What term describes a solid material whose atoms are arranged in a highly ordered repeating lattice, like quartz or diamond?',
        answer: 'Crystal',
        distractors: ['Polymer', 'Isotope', 'Alloy'],
        explanation: 'Quartz crystals vibrate so steadily under electricity that they power almost every modern wristwatch.',
        hook: 'Ordered atomic lattice = crystal.'
      },
      {
        id: 'wt_mball_2', category: 'world_leaders', difficulty: 'easy',
        question: 'Which heavy gunpowder artillery piece fired round iron shot from the decks of Age of Sail warships?',
        answer: 'Cannon',
        distractors: ['Musket', 'Trebuchet', 'Howitzer'],
        explanation: 'The word derives from Italian "cannone", meaning large tube.',
        hook: 'Ships of the line fired broadsides of cannon.'
      },
      {
        id: 'wt_mball_3', category: 'science', difficulty: 'easy',
        question: 'In statistics, what is the symmetrical "bell ___" shape of a normal distribution called?',
        answer: 'Curve',
        distractors: ['Line', 'Slope', 'Wave'],
        explanation: 'Carl Friedrich Gauss studied it so closely that mathematicians also call it the Gaussian distribution.',
        hook: 'The classic normal distribution is a bell curve.'
      },
      {
        id: 'wt_mball_4', category: 'science', difficulty: 'easy',
        question: 'What form of frozen precipitation falls as six-sided ice crystals?',
        answer: 'Snow',
        distractors: ['Hail', 'Sleet', 'Frost'],
        explanation: 'Water molecules bond at angles that naturally build hexagonal symmetry in every snowflake.',
        hook: 'Six-sided falling ice crystals are snow.'
      },
      {
        id: 'wt_mball_5', category: 'language', difficulty: 'medium',
        question: 'What connects Crystal, Cannon, Curve and Snow?',
        answer: 'Words before "ball"',
        distractors: ['Words before "glass"', 'Words after "ice"', 'Types of bowling delivery'],
        explanation: 'Crystal ball, cannonball, curveball and snowball — all four pair neatly before "ball".',
        hook: 'Crystal ball, cannonball, curveball, snowball.'
      }
    ]
  },
  {
    id: 'drinks_and_brewing',
    kind: 'theme',
    title: 'Drinks & brewing',
    blurb: 'Five iconic drinks and the stories behind them.',
    questions: [
      {
        id: 'wt_drk_1', category: 'food_drink', difficulty: 'easy',
        question: 'Which Mexican spirit must by law be distilled from blue agave grown mostly in the state of Jalisco?',
        answer: 'Tequila',
        distractors: ['Mezcal', 'Pisco', 'Cachaca'],
        explanation: 'While mezcal can be made from dozens of agave species, true tequila uses only Weber Azul (blue agave).',
        hook: 'Blue agave in Jalisco makes tequila.'
      },
      {
        id: 'wt_drk_2', category: 'food_drink', difficulty: 'easy',
        question: 'Which Japanese alcoholic drink is brewed by fermenting polished rice with koji mould rather than distilled?',
        answer: 'Sake',
        distractors: ['Shochu', 'Soju', 'Mirin'],
        explanation: 'Though often called "rice wine", sake\'s brewing method is actually closer to beer because starches are converted to sugar first.',
        hook: 'Sake is brewed from polished rice, not distilled.'
      },
      {
        id: 'wt_drk_3', category: 'food_drink', difficulty: 'medium',
        question: 'Which emerald-green anise spirit flavoured with wormwood was dubbed "The Green Fairy" by 19th-century Parisian artists?',
        answer: 'Absinthe',
        distractors: ['Chartreuse', 'Pastis', 'Ouzo'],
        explanation: 'Banned across much of Europe in the early 1900s over exaggerated hallucination claims, it is legally sold again today.',
        hook: 'Wormwood and anise gave Paris its Green Fairy: absinthe.'
      },
      {
        id: 'wt_drk_4', category: 'food_drink', difficulty: 'medium',
        question: 'Which notoriously pricey Indonesian coffee is made from beans eaten and excreted by Asian palm civets?',
        answer: 'Kopi luwak',
        distractors: ['Blue Mountain', 'Geisha', 'Maragogype'],
        explanation: 'Enzymes in the civet\'s digestive tract break down proteins in the coffee cherry.',
        hook: 'Palm civets process Indonesia\'s kopi luwak.'
      },
      {
        id: 'wt_drk_5', category: 'food_drink', difficulty: 'hard',
        question: 'Which Benedictine cellar master at Hautvillers Abbey helped refine the art of blending Champagne, though he did not invent its bubbles?',
        answer: 'Dom Perignon',
        distractors: ['Veuve Clicquot', 'Louis Roederer', 'Claude Moet'],
        explanation: 'Dom Pierre Perignon actually spent years trying to eliminate bubbles before English glassmakers made bottles strong enough to hold them.',
        hook: 'Dom Perignon perfected blending Champagne, not its fizz.'
      }
    ]
  },
  {
    id: 'mystery_units',
    kind: 'mystery',
    title: 'Units of measurement',
    blurb: 'Four everyday clues you can actually put a number on.',
    questions: [
      {
        id: 'wt_munit_1', category: 'science', difficulty: 'easy',
        question: 'Which part of the human body contains 26 bones — roughly a quarter of all the bones in an adult skeleton?',
        answer: 'Foot',
        distractors: ['Hand', 'Spine', 'Skull'],
        explanation: 'Each foot has 26 bones and over 100 ligaments, tendons and muscles working together to absorb impact.',
        hook: 'A quarter of your skeleton is in your two feet.'
      },
      {
        id: 'wt_munit_2', category: 'pop_culture', difficulty: 'easy',
        question: 'Which singular noun completes the name of the British rock band behind Paint It Black: The Rolling ___s?',
        answer: 'Stone',
        distractors: ['Wheel', 'Thunder', 'Pin'],
        explanation: 'Brian Jones named the band after Muddy Waters\' 1950 blues track Rollin\' Stone.',
        hook: 'Named after Muddy Waters\' Rollin\' Stone.'
      },
      {
        id: 'wt_munit_3', category: 'mythology', difficulty: 'medium',
        question: 'According to legend, Alexander the Great solved the impossible Gordian ___ by slicing straight through it with his sword. What noun?',
        answer: 'Knot',
        distractors: ['Maze', 'Chain', 'Riddle'],
        explanation: 'An oracle had prophesied that whoever untied the intricate knot in Phrygia would rule Asia.',
        hook: 'Alexander cut the Gordian Knot.'
      },
      {
        id: 'wt_munit_4', category: 'science', difficulty: 'easy',
        question: 'What was the surname of the Scottish inventor whose separate condenser transformed the steam engine in the 1760s?',
        answer: 'Watt',
        distractors: ['Boulton', 'Stephenson', 'Trevithick'],
        explanation: 'James Watt also coined the term "horsepower" to help buyers compare his steam engines with draft horses.',
        hook: 'James Watt supercharged the Industrial Revolution.'
      },
      {
        id: 'wt_munit_5', category: 'science', difficulty: 'easy',
        question: 'What connects Foot, Stone, Knot and Watt?',
        answer: 'Units of measurement',
        distractors: ['Nautical sailing terms', 'Types of rock', 'English pub games'],
        explanation: 'Foot (length), stone (weight — 14 pounds), knot (nautical speed) and watt (power) are all units of measurement.',
        hook: 'Length, weight, speed and power: units of measurement.'
      }
    ]
  },
  {
    id: 'starts_with_c',
    kind: 'theme',
    title: 'All answers start with C',
    blurb: 'Every answer in this round starts with the letter C.',
    questions: [
      {
        id: 'wt_c_1', category: 'aus_history', difficulty: 'easy',
        question: 'Which planned city was chosen in 1908 as a compromise capital between rivals Sydney and Melbourne?',
        answer: 'Canberra',
        distractors: ['Cairns', 'Coffs Harbour', 'Cessnock'],
        explanation: 'Chicago architects Walter Burley Griffin and Marion Mahony Griffin won the 1912 international design competition.',
        hook: 'Sydney vs Melbourne gave Australia Canberra.'
      },
      {
        id: 'wt_c_2', category: 'science', difficulty: 'easy',
        question: 'Which green pigment lets plants capture sunlight for photosynthesis?',
        answer: 'Chlorophyll',
        distractors: ['Cellulose', 'Carotene', 'Collagen'],
        explanation: 'Chlorophyll absorbs red and blue light strongly while reflecting green light, giving foliage its colour.',
        hook: 'Chlorophyll makes leaves green and fuels photosynthesis.'
      },
      {
        id: 'wt_c_3', category: 'arts_lit', difficulty: 'medium',
        question: 'Which Polish Romantic composer wrote almost exclusively for solo piano, including his Nocturnes and Mazurkas?',
        answer: 'Chopin',
        distractors: ['Copland', 'Corelli', 'Cherubini'],
        explanation: 'Frederic Chopin moved to Paris at 20, yet requested his heart be returned to Warsaw after his death.',
        hook: 'Chopin was the poet of the solo piano.'
      },
      {
        id: 'wt_c_4', category: 'science', difficulty: 'easy',
        question: 'Which tree-dwelling lizard can swivel each eye independently and fire its sticky tongue faster than a fighter jet accelerates?',
        answer: 'Chameleon',
        distractors: ['Caiman', 'Chuckwalla', 'Copperhead'],
        explanation: 'Chameleons change colour mainly to regulate temperature and signal mood rather than purely for camouflage.',
        hook: 'Swivel eyes and colour-shifting skin: the chameleon.'
      },
      {
        id: 'wt_c_5', category: 'science', difficulty: 'hard',
        question: 'Which apparent deflection caused by Earth\'s rotation makes cyclones spin clockwise in the Southern Hemisphere?',
        answer: 'Coriolis effect',
        distractors: ['Compton effect', 'Casimir effect', 'Cherenkov effect'],
        explanation: 'Described by French mathematician Gaspard-Gustave de Coriolis in 1835, it steers large-scale winds — though not household plugholes.',
        hook: 'Earth\'s spin drives the Coriolis effect on cyclones.'
      }
    ]
  },
  {
    id: 'mystery_card_suits',
    kind: 'mystery',
    title: 'Playing card suits',
    blurb: 'Four clues from geology, gardening and anatomy that deal a full hand.',
    questions: [
      {
        id: 'wt_mcrd_1', category: 'science', difficulty: 'easy',
        question: 'Which crystalline form of pure carbon sits at the top of the Mohs hardness scale at 10?',
        answer: 'Diamond',
        distractors: ['Corundum', 'Quartz', 'Topaz'],
        explanation: 'Despite its extreme hardness against scratching, a diamond can still shatter if struck along a cleavage plane.',
        hook: 'Mohs 10: diamond.'
      },
      {
        id: 'wt_mcrd_2', category: 'sports', difficulty: 'easy',
        question: 'What is the general name for the long-shafted stick swung by a golfer to strike the ball?',
        answer: 'Club',
        distractors: ['Mallet', 'Cue', 'Bat'],
        explanation: 'In golf rules, a player may carry at most 14 clubs in their bag during a round.',
        hook: 'Max 14 clubs in a golf bag.'
      },
      {
        id: 'wt_mcrd_3', category: 'language', difficulty: 'easy',
        question: 'Which flat-bladed digging tool appears in the blunt idiom "call a ___ a ___"?',
        answer: 'Spade',
        distractors: ['Shovel', 'Trowel', 'Hoe'],
        explanation: 'The proverb goes all the way back to a Greek saying about calling a fig a fig and a trough a trough.',
        hook: 'Call a spade a spade.'
      },
      {
        id: 'wt_mcrd_4', category: 'science', difficulty: 'easy',
        question: 'Which four-chambered muscular organ pumps roughly 7,000 litres of blood around the human body every day?',
        answer: 'Heart',
        distractors: ['Lung', 'Kidney', 'Liver'],
        explanation: 'Over an average lifetime, the human heart beats more than two and a half billion times without pausing.',
        hook: 'Four chambers, 2.5 billion beats: the heart.'
      },
      {
        id: 'wt_mcrd_5', category: 'pop_culture', difficulty: 'easy',
        question: 'What connects Diamond, Club, Spade and Heart?',
        answer: 'Suits in a deck of cards',
        distractors: ['Golf tournament trophies', 'Parts of a watch', 'Tarot arcana'],
        explanation: 'French cardmakers in the late 15th century standardised the four suits we still play with today.',
        hook: 'Hearts, diamonds, clubs and spades: the four playing card suits.'
      }
    ]
  },
  {
    id: 'space_and_sky',
    kind: 'theme',
    title: 'Space & sky',
    blurb: 'Five wonders beyond the clouds, from Mars to interstellar space.',
    questions: [
      {
        id: 'wt_spc_1', category: 'science', difficulty: 'easy',
        question: 'Which NASA space probe launched in 1977 became the first human-made object to enter interstellar space?',
        answer: 'Voyager 1',
        distractors: ['Pioneer 10', 'New Horizons', 'Cassini'],
        explanation: 'Voyager 1 carries the Golden Record — greetings, whale song and Chuck Berry aimed at any future alien listener.',
        hook: 'Voyager 1 is humanity\'s farthest ambassador.'
      },
      {
        id: 'wt_spc_2', category: 'science', difficulty: 'easy',
        question: 'Which famous short-period comet returns to the inner Solar System roughly every 75 to 76 years and next visits in 2061?',
        answer: 'Halley\'s Comet',
        distractors: ['Hale-Bopp', 'Shoemaker-Levy 9', 'Comet Encke'],
        explanation: 'Edmond Halley realised sightings from 1531, 1607 and 1682 were all the same returning comet — and it even appears on the Bayeux Tapestry.',
        hook: 'Halley\'s Comet comes round every ~76 years.'
      },
      {
        id: 'wt_spc_3', category: 'science', difficulty: 'easy',
        question: 'What is the scientific name for the Southern Lights sometimes visible from Tasmania and southern Victoria?',
        answer: 'Aurora australis',
        distractors: ['Aurora borealis', 'Zodiacal light', 'Airglow'],
        explanation: 'Charged particles from the Sun slam into Earth\'s upper atmosphere, making oxygen glow green and red.',
        hook: 'Australis means southern: aurora australis.'
      },
      {
        id: 'wt_spc_4', category: 'science', difficulty: 'medium',
        question: 'Which colossal shield volcano on Mars is nearly three times the height of Mount Everest?',
        answer: 'Olympus Mons',
        distractors: ['Maxwell Montes', 'Valles Marineris', 'Tharsis Tholus'],
        explanation: 'Rising nearly 22 kilometres high, Olympus Mons is so broad its gentle slope would barely feel uphill as you walked it.',
        hook: 'Olympus Mons on Mars towers ~22 km high.'
      },
      {
        id: 'wt_spc_5', category: 'science', difficulty: 'medium',
        question: 'Which vast doughnut-shaped ring of icy bodies beyond Neptune\'s orbit is home to Pluto, Eris and Makemake?',
        answer: 'Kuiper Belt',
        distractors: ['Oort Cloud', 'Asteroid Belt', 'Van Allen Belt'],
        explanation: 'Discovering hundreds of icy neighbours in the Kuiper Belt prompted astronomers to reclassify Pluto as a dwarf planet in 2006.',
        hook: 'Pluto orbits inside the icy Kuiper Belt.'
      }
    ]
  },
  {
    id: 'mystery_cocktails',
    kind: 'mystery',
    title: 'Classic cocktails',
    blurb: 'Four clues from hardware, New York and wildflowers that meet at the bar.',
    questions: [
      {
        id: 'wt_mcock_1', category: 'science', difficulty: 'easy',
        question: 'Which common hand tool comes in flathead and Phillips varieties?',
        answer: 'Screwdriver',
        distractors: ['Spanner', 'Allen key', 'Pliers'],
        explanation: 'Henry F. Phillips patented the self-centring cross-shaped screw head in the 1930s for faster car assembly lines.',
        hook: 'Flathead or Phillips: a screwdriver.'
      },
      {
        id: 'wt_mcock_2', category: 'geography', difficulty: 'easy',
        question: 'Which island is the smallest yet most densely populated of New York City\'s five boroughs?',
        answer: 'Manhattan',
        distractors: ['Brooklyn', 'Staten Island', 'Queens'],
        explanation: 'Its name comes from the Lenape word "Mannahatta", often translated as "island of many hills".',
        hook: 'Manhattan is NYC\'s island heart.'
      },
      {
        id: 'wt_mcock_3', category: 'language', difficulty: 'easy',
        question: 'Which adjective meaning "worldly and at ease in many countries" also titles a famous women\'s magazine?',
        answer: 'Cosmopolitan',
        distractors: ['Metropolitan', 'Bohemian', 'Provincial'],
        explanation: 'From Greek "kosmopolites", literally "citizen of the world".',
        hook: 'A citizen of the world is cosmopolitan.'
      },
      {
        id: 'wt_mcock_4', category: 'language', difficulty: 'medium',
        question: 'What is the Spanish word for the daisy flower, derived from the Greek for pearl?',
        answer: 'Margarita',
        distractors: ['Rosa', 'Azucena', 'Girasol'],
        explanation: 'The classic daisy-family sour cocktail — spirit, orange liqueur and citrus — gave the drink its Spanish name.',
        hook: 'Margarita means daisy in Spanish.'
      },
      {
        id: 'wt_mcock_5', category: 'food_drink', difficulty: 'easy',
        question: 'What connects Screwdriver, Manhattan, Cosmopolitan and Margarita?',
        answer: 'Classic cocktails',
        distractors: ['New York subway lines', '1950s Broadway shows', 'Types of pizza'],
        explanation: 'Vodka and orange, whiskey and vermouth, vodka and cranberry, tequila and lime — four bar-menu icons.',
        hook: 'Order at the bar: Screwdriver, Manhattan, Cosmopolitan, Margarita.'
      }
    ]
  },
  {
    id: 'myth_everyday_words',
    kind: 'theme',
    title: 'Mythology in everyday words',
    blurb: 'Five English words straight out of ancient Greek myth.',
    questions: [
      {
        id: 'wt_mythw_1', category: 'mythology', difficulty: 'easy',
        question: 'Which Titan condemned to hold up the heavens gave his name to a bound collection of maps?',
        answer: 'Atlas',
        distractors: ['Prometheus', 'Cronus', 'Hyperion'],
        explanation: 'Cartographer Gerardus Mercator put the Titan\'s image on the title page of his 1595 map book, cementing the name.',
        hook: 'Atlas held up the sky and named the map book.'
      },
      {
        id: 'wt_mythw_2', category: 'mythology', difficulty: 'easy',
        question: 'Which talkative mountain nymph was cursed by Hera to repeat only the last words spoken to her?',
        answer: 'Echo',
        distractors: ['Daphne', 'Calypso', 'Circe'],
        explanation: 'After Narcissus rejected her, Echo faded away until only her bouncing voice remained in caves and valleys.',
        hook: 'Echo could only repeat the last words she heard.'
      },
      {
        id: 'wt_mythw_3', category: 'mythology', difficulty: 'medium',
        question: 'Which Greek goddess of retribution against hubris gave English its word for an unbeatable arch-rival?',
        answer: 'Nemesis',
        distractors: ['Eris', 'Hecate', 'Nike'],
        explanation: 'Nemesis punished mortals who grew too arrogant for their own good — including Narcissus.',
        hook: 'Nemesis was the goddess of inescapable payback.'
      },
      {
        id: 'wt_mythw_4', category: 'mythology', difficulty: 'medium',
        question: 'Which word for sudden overwhelming terror comes from the goat-legged god of the wild whose shout scattered armies?',
        answer: 'Panic',
        distractors: ['Phobia', 'Havoc', 'Frenzy'],
        explanation: 'Ancient Greeks blamed inexplicable dread in lonely woods on the unseen presence of the god Pan.',
        hook: 'The god Pan\'s terrifying shout gave us panic.'
      },
      {
        id: 'wt_mythw_5', category: 'mythology', difficulty: 'medium',
        question: 'Which verb meaning "to tease with something just out of reach" comes from a king punished in the Underworld?',
        answer: 'Tantalise',
        distractors: ['Mesmerise', 'Ostracise', 'Jinx'],
        explanation: 'King Tantalus stood chin-deep in water beneath fruit boughs that receded every time he tried to drink or eat.',
        hook: 'Tantalus\'s eternal torture gave English "tantalise".'
      }
    ]
  },
  {
    id: 'mystery_after_black',
    kind: 'mystery',
    title: 'Words after "Black"',
    blurb: 'Four standalone clues with a dark wordplay twist.',
    questions: [
      {
        id: 'wt_mblk_1', category: 'sports', difficulty: 'easy',
        question: 'Which three-letter word means both a square cardboard container and to fight in a ring with padded gloves?',
        answer: 'Box',
        distractors: ['Bag', 'Ring', 'Spar'],
        explanation: 'Boxing Day on 26 December gets its name from charity boxes distributed to servants and tradespeople, not pugilism.',
        hook: 'Cardboard container or fight in a ring: box.'
      },
      {
        id: 'wt_mblk_2', category: 'arts_lit', difficulty: 'easy',
        question: 'What was the name of Robinson Crusoe\'s rescued companion on his desert island?',
        answer: 'Friday',
        distractors: ['Crusoe', 'Manley', 'Sunday'],
        explanation: 'Daniel Defoe had Crusoe name him after the day of the week on which they met.',
        hook: 'Crusoe\'s companion was named Friday.'
      },
      {
        id: 'wt_mblk_3', category: 'geography', difficulty: 'easy',
        question: 'Which open-air gathering of stalls — like Melbourne\'s Queen Victoria or Adelaide\'s Central — sells fresh produce?',
        answer: 'Market',
        distractors: ['Arcade', 'Bazaar', 'Depot'],
        explanation: 'Queen Victoria Market has operated on the same Melbourne site since 1878.',
        hook: 'Queen Vic and Adelaide Central are iconic markets.'
      },
      {
        id: 'wt_mblk_4', category: 'sports', difficulty: 'easy',
        question: 'On a standard golf course, what are the 18 numbered playing segments from tee to cup called?',
        answer: 'Hole',
        distractors: ['Fairway', 'Green', 'Link'],
        explanation: 'St Andrews fixed the modern standard at 18 holes in 1764 after shrinking its Old Course from 22.',
        hook: 'Eighteen holes make a full round of golf.'
      },
      {
        id: 'wt_mblk_5', category: 'language', difficulty: 'medium',
        question: 'What connects Box, Friday, Market and Hole?',
        answer: 'Words after "Black"',
        distractors: ['Words after "Green"', 'Words before "board"', 'Terms in retail'],
        explanation: 'Black box, Black Friday, black market and black hole — all four follow the word "Black".',
        hook: 'Black box, Black Friday, black market, black hole.'
      }
    ]
  },
  {
    id: 'sports_oddities',
    kind: 'theme',
    title: 'Sports oddities',
    blurb: 'Five famous quirks, tactics and traditions from world sport.',
    questions: [
      {
        id: 'wt_spod_1', category: 'sports', difficulty: 'medium',
        question: 'Which mathematical rain-rule formula used in limited-overs cricket was devised by two English statisticians in 1997?',
        answer: 'Duckworth-Lewis',
        distractors: ['Hawkeye', 'Snickometer', 'CricViz'],
        explanation: 'Frank Duckworth and Tony Lewis created the resource table after South Africa\'s farcical 1992 World Cup semi-final rain target.',
        hook: 'Rain stops play in cricket: cue Duckworth-Lewis.'
      },
      {
        id: 'wt_spod_2', category: 'sports', difficulty: 'easy',
        question: 'Which backwards high-jumping technique revolutionised athletics when an American college student won gold with it in Mexico City 1968?',
        answer: 'Fosbury Flop',
        distractors: ['Straddle Roll', 'Western Roll', 'Scissor Kick'],
        explanation: 'Dick Fosbury realised foam landing mats meant jumpers no longer had to land on their feet in sandpits.',
        hook: 'Dick Fosbury flopped backwards over the bar into history.'
      },
      {
        id: 'wt_spod_3', category: 'sports', difficulty: 'easy',
        question: 'What is the prized, faded woollen cap presented to every Australian Test cricketer on debut called?',
        answer: 'Baggy Green',
        distractors: ['Southern Cross', 'Bradman Cap', 'Gold Crest'],
        explanation: 'Many players keep the exact same cap throughout their entire career, wearing its frayed brim as a badge of honour.',
        hook: 'Australia\'s Test cap is the Baggy Green.'
      },
      {
        id: 'wt_spod_4', category: 'sports', difficulty: 'hard',
        question: 'Which cheeky chipped penalty kick down the middle of the goal is named after a Czechoslovak footballer at Euro 1976?',
        answer: 'Panenka',
        distractors: ['Cruyff Turn', 'Rabona', 'Scorpion'],
        explanation: 'Antonin Panenka practised the slow dink for two years before using it on the winning penalty against West Germany.',
        hook: 'Dink the penalty gently down the middle: a Panenka.'
      },
      {
        id: 'wt_spod_5', category: 'sports', difficulty: 'medium',
        question: 'In tennis, which phrase borrowed from contract bridge describes winning all four major championships in a single calendar year?',
        answer: 'Grand Slam',
        distractors: ['Triple Crown', 'Clean Sweep', 'Golden Set'],
        explanation: 'Only two men (Don Budge and Rod Laver, twice) and three women (Maureen Connolly, Margaret Court and Steffi Graf) have done it in singles.',
        hook: 'Bridge gave tennis the phrase Grand Slam.'
      }
    ]
  },
  {
    id: 'mystery_greek_letters',
    kind: 'mystery',
    title: 'Greek letters',
    blurb: 'Four clues from rivers, maths, wolves and James Bond watches.',
    questions: [
      {
        id: 'wt_mgrk_1', category: 'geography', difficulty: 'easy',
        question: 'What is the fan-shaped landform created by sediment deposited where a river meets the sea, as at the Nile or Mekong?',
        answer: 'Delta',
        distractors: ['Estuary', 'Fjord', 'Atoll'],
        explanation: 'Herodotus named the Nile\'s triangular mouth after the triangular Greek capital letter.',
        hook: 'Triangular river mouth = delta.'
      },
      {
        id: 'wt_mgrk_2', category: 'science', difficulty: 'medium',
        question: 'In mathematics, which symbol is written as a large jagged capital letter to indicate summing a series of terms?',
        answer: 'Sigma',
        distractors: ['Integral', 'Factorial', 'Lambda'],
        explanation: 'Capital sigma stands for "sum" (from Greek "summa" / s-sound), while lowercase sigma denotes standard deviation.',
        hook: 'Capital sigma means sum everything up.'
      },
      {
        id: 'wt_mgrk_3', category: 'science', difficulty: 'easy',
        question: 'What term is used in animal behaviour and software testing for the very first or dominant version?',
        answer: 'Alpha',
        distractors: ['Prime', 'Apex', 'Core'],
        explanation: 'Software typically progresses from internal alpha builds to public beta before release.',
        hook: 'First stage or pack leader: alpha.'
      },
      {
        id: 'wt_mgrk_4', category: 'pop_culture', difficulty: 'medium',
        question: 'Which luxury Swiss watchmaker has supplied James Bond\'s Seamaster wristwatch since GoldenEye in 1995?',
        answer: 'Omega',
        distractors: ['Rolex', 'Tag Heuer', 'Breitling'],
        explanation: 'Omega also built the Speedmaster worn on the Moon during Apollo 11.',
        hook: 'Bond\'s Seamaster and Apollo\'s Moonwatch are both Omegas.'
      },
      {
        id: 'wt_mgrk_5', category: 'language', difficulty: 'easy',
        question: 'What connects Delta, Sigma, Alpha and Omega?',
        answer: 'Greek letters',
        distractors: ['Airline names', 'Luxury car badges', 'Constellations'],
        explanation: 'Alpha, delta, sigma and omega are all letters of the Greek alphabet (first through last).',
        hook: 'From alpha to omega: Greek letters.'
      }
    ]
  }
];
