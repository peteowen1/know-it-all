// Weekly Themed Five rounds (37-52 of 52) for The Saturday Paper.
// Alternates between named themes (`kind: 'theme'`) and Only Connect / Saturday Quiz Time
// style mystery connection rounds (`kind: 'mystery'`, where Q5 asks what links Q1-Q4).

export const WEEKLY_THEMES_C = [
  {
    id: 'books_to_films',
    kind: 'theme',
    title: 'Books turned into films',
    blurb: 'Five celebrated novels that became cinema classics.',
    questions: [
      {
        id: 'wt_b2f_1', category: 'arts_lit', difficulty: 'easy',
        question: 'Which Harper Lee novel became a 1962 film starring Gregory Peck as Alabama lawyer Atticus Finch?',
        answer: 'To Kill a Mockingbird',
        distractors: ['Of Mice and Men', 'The Catcher in the Rye', 'In Cold Blood'],
        explanation: 'Peck won the Best Actor Oscar, and the American Film Institute later voted Atticus Finch cinema\'s greatest hero.',
        hook: 'Gregory Peck brought Atticus Finch to life.'
      },
      {
        id: 'wt_b2f_2', category: 'arts_lit', difficulty: 'easy',
        question: 'Which 1965 Frank Herbert sci-fi epic about the desert planet Arrakis was adapted by both David Lynch and Denis Villeneuve?',
        answer: 'Dune',
        distractors: ['Foundation', 'Hyperion', 'Solaris'],
        explanation: 'Herbert was inspired to write Dune after reporting on shifting Oregon sand dunes stabilised by beach grass.',
        hook: 'Arrakis and its giant sandworms: Dune.'
      },
      {
        id: 'wt_b2f_3', category: 'arts_lit', difficulty: 'easy',
        question: 'Which Mario Puzo crime novel inspired Francis Ford Coppola\'s 1972 Best Picture winner starring Marlon Brando?',
        answer: 'The Godfather',
        distractors: ['Goodfellas', 'Scarface', 'Casino'],
        explanation: 'Puzo co-wrote the screenplay with Coppola, winning Best Adapted Screenplay for both the first film and Part II.',
        hook: 'Mario Puzo\'s Corleone saga became The Godfather.'
      },
      {
        id: 'wt_b2f_4', category: 'arts_lit', difficulty: 'medium',
        question: 'Ridley Scott\'s 1982 neo-noir Blade Runner was loosely adapted from which Philip K. Dick novel?',
        answer: 'Do Androids Dream of Electric Sheep?',
        distractors: ['The Man in the High Castle', 'Ubik', 'A Scanner Darkly'],
        explanation: 'Screenwriter Hampton Fancher lifted the title "Blade Runner" from an unrelated William S. Burroughs screenplay treatment.',
        hook: 'Deckard hunts replicants from Dick\'s Electric Sheep.'
      },
      {
        id: 'wt_b2f_5', category: 'aus_history', difficulty: 'medium',
        question: 'Which haunting 1967 Joan Lindsay novel about vanished Victorian schoolgirls became Peter Weir\'s breakout 1975 film?',
        answer: 'Picnic at Hanging Rock',
        distractors: ['My Brilliant Career', 'Wake in Fright', 'The Chant of Jimmie Blacksmith'],
        explanation: 'Lindsay wrote the mystery so convincingly that generations of readers assumed the 1900 disappearance really happened.',
        hook: 'Joan Lindsay\'s eerie mystery: Picnic at Hanging Rock.'
      }
    ]
  },
  {
    id: 'mystery_nato',
    kind: 'mystery',
    title: 'NATO phonetic alphabet',
    blurb: 'Four clues from dancing, spirits and travel spelled out loud.',
    questions: [
      {
        id: 'wt_mnato_1', category: 'arts_lit', difficulty: 'easy',
        question: 'Which passionate partner dance originated in the working-class port districts of Buenos Aires and Montevideo?',
        answer: 'Tango',
        distractors: ['Samba', 'Flamenco', 'Salsa'],
        explanation: 'Accompanied by the bandoneon, Rioplatense tango was inscribed on UNESCO\'s intangible heritage list in 2009.',
        hook: 'It takes two to tango in Buenos Aires.'
      },
      {
        id: 'wt_mnato_2', category: 'food_drink', difficulty: 'easy',
        question: 'Which barrel-aged grain spirit takes its name from the Gaelic "uisge beatha", meaning "water of life"?',
        answer: 'Whiskey',
        distractors: ['Brandy', 'Vodka', 'Gin'],
        explanation: 'Scotland, Canada and Japan omit the "e" (whisky), while Ireland and the United States usually include it (whiskey).',
        hook: 'Water of life = whiskey.'
      },
      {
        id: 'wt_mnato_3', category: 'sports', difficulty: 'easy',
        question: 'In which sport do players compete for the Ryder Cup, the Green Jacket and the Claret Jug?',
        answer: 'Golf',
        distractors: ['Polo', 'Tennis', 'Rowing'],
        explanation: 'The Masters awards the Green Jacket at Augusta, while The Open Championship hands over the Claret Jug.',
        hook: 'Green Jacket and Claret Jug belong to golf.'
      },
      {
        id: 'wt_mnato_4', category: 'pop_culture', difficulty: 'easy',
        question: 'Which word begins the title of the Eagles\' 1977 Grammy-winning rock anthem about a place you "can never leave"?',
        answer: 'Hotel',
        distractors: ['Motel', 'Palace', 'House'],
        explanation: 'Hotel California\'s twin guitar solo by Don Felder and Joe Walsh remains one of rock\'s most recognisable finales.',
        hook: 'Welcome to the Hotel California.'
      },
      {
        id: 'wt_mnato_5', category: 'language', difficulty: 'easy',
        question: 'What connects Tango, Whiskey, Golf and Hotel?',
        answer: 'NATO phonetic alphabet words',
        distractors: ['James Bond code names', 'Names of hurricanes', 'Classic Monopoly editions'],
        explanation: 'T for Tango, W for Whiskey, G for Golf and H for Hotel — four code words in the international radiotelephony alphabet.',
        hook: 'Roger that: Tango, Whiskey, Golf, Hotel.'
      }
    ]
  },
  {
    id: 'borrowed_words',
    kind: 'theme',
    title: 'Words borrowed into English',
    blurb: 'Five everyday English words adopted from other languages.',
    questions: [
      {
        id: 'wt_borr_1', category: 'language', difficulty: 'easy',
        question: 'Which German compound literally translating as "children\'s garden" was coined by educator Friedrich Froebel in 1840?',
        answer: 'Kindergarten',
        distractors: ['Rucksack', 'Wanderlust', 'Poltergeist'],
        explanation: 'Froebel pictured young children as tender plants nurtured in a playful garden rather than drilled in rows.',
        hook: 'Kinder (children) + Garten (garden) = kindergarten.'
      },
      {
        id: 'wt_borr_2', category: 'language', difficulty: 'easy',
        question: 'Which Japanese word meaning "harbour wave" describes a vast ocean wave triggered by an undersea earthquake?',
        answer: 'Tsunami',
        distractors: ['Typhoon', 'Origami', 'Kamikaze'],
        explanation: 'Fishermen out at sea often felt nothing as a tsunami passed beneath them, only discovering their harbour destroyed on return.',
        hook: 'Tsu (harbour) + nami (wave) = tsunami.'
      },
      {
        id: 'wt_borr_3', category: 'language', difficulty: 'medium',
        question: 'Which Japanese loanword literally means "empty orchestra"?',
        answer: 'Karaoke',
        distractors: ['Bento', 'Emoji', 'Sudoku'],
        explanation: 'From "kara" (empty) and "oke" (short for orchestra) — a backing track waiting for a live singer.',
        hook: 'Empty orchestra = karaoke.'
      },
      {
        id: 'wt_borr_4', category: 'language', difficulty: 'medium',
        question: 'Which Yiddish-derived verb means to chat warmly and network in order to win someone over?',
        answer: 'Schmooze',
        distractors: ['Kvetch', 'Klutz', 'Nosh'],
        explanation: 'It comes from Yiddish "shmuesn" (to converse), tracing back to Hebrew "shemu\'oth" meaning rumours or news.',
        hook: 'Work the room and schmooze.'
      },
      {
        id: 'wt_borr_5', category: 'aus_history', difficulty: 'easy',
        question: 'Which iconic curved throwing weapon takes its name from the Dharug language of the Sydney region?',
        answer: 'Boomerang',
        distractors: ['Woomera', 'Didgeridoo', 'Billabong'],
        explanation: 'Non-returning hunting boomerangs were far more widespread across Australia than the returning aerodynamic kind.',
        hook: 'Dharug speakers around Sydney gave the world "boomerang".'
      }
    ]
  },
  {
    id: 'mystery_coffee',
    kind: 'mystery',
    title: 'Coffee orders',
    blurb: 'Four clues from Yemen, Italy and an orchestra pit that wake you up.',
    questions: [
      {
        id: 'wt_mcof_1', category: 'geography', difficulty: 'medium',
        question: 'Which historic Yemeni port on the Red Sea was the world\'s dominant coffee-exporting hub from the 15th to 17th centuries?',
        answer: 'Mocha',
        distractors: ['Aden', 'Jeddah', 'Muscat'],
        explanation: 'Beans shipped through Mocha had a naturally chocolaty note, which is how chocolate-flavoured coffee inherited the port\'s name.',
        hook: 'The Yemeni port of Mocha named the chocolate-coffee blend.'
      },
      {
        id: 'wt_mcof_2', category: 'language', difficulty: 'easy',
        question: 'What is the Italian word for milk?',
        answer: 'Latte',
        distractors: ['Panna', 'Acqua', 'Burro'],
        explanation: 'Order just a "latte" in Rome and you will likely be handed a plain glass of milk instead of a caffe latte.',
        hook: 'In Italy, latte simply means milk.'
      },
      {
        id: 'wt_mcof_3', category: 'arts_lit', difficulty: 'easy',
        question: 'Which tiny half-size flute plays an octave higher than a standard concert flute?',
        answer: 'Piccolo',
        distractors: ['Fife', 'Oboe', 'Cornet'],
        explanation: 'Its name is short for Italian "flauto piccolo" — literally "little flute".',
        hook: 'Piccolo means small in Italian.'
      },
      {
        id: 'wt_mcof_4', category: 'language', difficulty: 'easy',
        question: 'What is the Italian word for an American person?',
        answer: 'Americano',
        distractors: ['Italiano', 'Romano', 'Napoletano'],
        explanation: 'Story has it that WWII US soldiers in Italy diluted strong espresso with hot water to resemble drip coffee from home.',
        hook: 'Diluted espresso became the Americano.'
      },
      {
        id: 'wt_mcof_5', category: 'food_drink', difficulty: 'easy',
        question: 'What connects Mocha, Latte, Piccolo and Americano?',
        answer: 'Coffee orders',
        distractors: ['Italian cheese varieties', 'Opera terms', 'Mediterranean ports'],
        explanation: 'All four are staples on an espresso bar menu.',
        hook: 'What\'s your morning order: mocha, latte, piccolo or americano?'
      }
    ]
  },
  {
    id: 'starts_with_s',
    kind: 'theme',
    title: 'All answers start with S',
    blurb: 'Every answer in this round starts with the letter S.',
    questions: [
      {
        id: 'wt_s_1', category: 'geography', difficulty: 'easy',
        question: 'Which vast North African desert covers roughly a third of the African continent?',
        answer: 'Sahara',
        distractors: ['Sahel', 'Sonora', 'Simpson'],
        explanation: 'Its name comes from the Arabic word "sahra", meaning simply "desert".',
        hook: 'Sahara literally means desert in Arabic.'
      },
      {
        id: 'wt_s_2', category: 'arts_lit', difficulty: 'easy',
        question: 'Which Cremonese luthier\'s 17th- and 18th-century violins are prized above all others and sell for tens of millions?',
        answer: 'Stradivarius',
        distractors: ['Steinway', 'Schubert', 'Salieri'],
        explanation: 'Antonio Stradivari crafted roughly 1,100 instruments in Cremona, of which around 650 survive today.',
        hook: 'Stradivarius violins are the gold standard of Cremona.'
      },
      {
        id: 'wt_s_3', category: 'world_leaders', difficulty: 'easy',
        question: 'Which Athenian philosopher wrote nothing down himself, taught Plato, and was sentenced to drink hemlock in 399 BC?',
        answer: 'Socrates',
        distractors: ['Sophocles', 'Seneca', 'Solon'],
        explanation: 'His relentless questioning technique lives on in universities and law schools as the Socratic method.',
        hook: 'Socrates asked the questions and Plato wrote them down.'
      },
      {
        id: 'wt_s_4', category: 'science', difficulty: 'easy',
        question: 'Which instrument detects and records ground vibrations caused by earthquakes?',
        answer: 'Seismograph',
        distractors: ['Spectrometer', 'Sextant', 'Stethoscope'],
        explanation: 'Chinese polymath Zhang Heng built the first known earthquake detector in AD 132 using bronze dragons and falling balls.',
        hook: 'Earthquakes are traced on a seismograph.'
      },
      {
        id: 'wt_s_5', category: 'world_leaders', difficulty: 'medium',
        question: 'By what name were the British women\'s voting-rights campaigners led by Emmeline Pankhurst famously known?',
        answer: 'Suffragettes',
        distractors: ['Sans-culottes', 'Separatists', 'Socialites'],
        explanation: 'A Daily Mail reporter coined "suffragette" in 1906 as a mocking diminutive — and Pankhurst\'s movement proudly adopted it.',
        hook: 'Pankhurst\'s campaigners embraced the name Suffragettes.'
      }
    ]
  },
  {
    id: 'mystery_instruments',
    kind: 'mystery',
    title: 'Musical instruments',
    blurb: 'Four clues from geometry, anatomy, courts and wildlife that form a band.',
    questions: [
      {
        id: 'wt_mins_1', category: 'science', difficulty: 'easy',
        question: 'Which three-sided polygon has interior angles that always add up to 180 degrees on a flat plane?',
        answer: 'Triangle',
        distractors: ['Trapezium', 'Pentagon', 'Rhombus'],
        explanation: 'Its rigid shape makes the triangle the fundamental building block of bridges and roof trusses.',
        hook: 'Three sides, 180 degrees: triangle.'
      },
      {
        id: 'wt_mins_2', category: 'science', difficulty: 'easy',
        question: 'What biological term describes a collection of tissues performing a specific vital function, such as the liver, kidney or skin?',
        answer: 'Organ',
        distractors: ['Gland', 'Membrane', 'Vessel'],
        explanation: 'Skin is the largest organ of the human body by both surface area and weight.',
        hook: 'Heart, liver and skin are all organs.'
      },
      {
        id: 'wt_mins_3', category: 'world_leaders', difficulty: 'medium',
        question: 'In England and Wales, what is the traditional title for a part-time Crown Court judge — or a device that captures audio?',
        answer: 'Recorder',
        distractors: ['Bailiff', 'Magistrate', 'Sheriff'],
        explanation: 'The title dates back to medieval civic officials whose duty was to remember and state local customary law.',
        hook: 'A recorder preserves sound or presides in court.'
      },
      {
        id: 'wt_mins_4', category: 'science', difficulty: 'easy',
        question: 'What keratin-packed protrusion grows on the snout of a rhinoceros, unlike the bony antlers of a deer?',
        answer: 'Horn',
        distractors: ['Tusk', 'Spur', 'Crest'],
        explanation: 'Rhino horn is made of compacted keratin — the exact same protein as human hair and fingernails.',
        hook: 'A rhino\'s horn is compacted keratin, not bone.'
      },
      {
        id: 'wt_mins_5', category: 'arts_lit', difficulty: 'easy',
        question: 'What connects Triangle, Organ, Recorder and Horn?',
        answer: 'Musical instruments',
        distractors: ['Parts of a ship', 'Terms in geometry', 'Sailing hazards'],
        explanation: 'Percussion, keyboard, woodwind and brass — all four are musical instruments.',
        hook: 'Strike up the band: triangle, organ, recorder and horn.'
      }
    ]
  },
  {
    id: 'famous_pairs',
    kind: 'theme',
    title: 'Famous pairs',
    blurb: 'Five historic double acts from explorers to DNA pioneers.',
    questions: [
      {
        id: 'wt_pair_1', category: 'aus_history', difficulty: 'easy',
        question: 'Which ill-fated pair led the 1860-61 Victorian Exploring Expedition from Melbourne to the Gulf of Carpentaria?',
        answer: 'Burke and Wills',
        distractors: ['Hume and Hovell', 'Blaxland and Lawson', 'Bass and Flinders'],
        explanation: 'They missed their Cooper Creek supply party by mere hours on the return trek; only John King survived thanks to the Yandruwandha people.',
        hook: 'Burke and Wills missed their relief party at Cooper Creek by hours.'
      },
      {
        id: 'wt_pair_2', category: 'arts_lit', difficulty: 'easy',
        question: 'Which Victorian librettist and composer partnership created The Pirates of Penzance, H.M.S. Pinafore and The Mikado?',
        answer: 'Gilbert and Sullivan',
        distractors: ['Rodgers and Hammerstein', 'Lerner and Loewe', 'Beaumont and Fletcher'],
        explanation: 'Their fourteen comic operas invented the patter song — though the two men famously fell out over the price of a theatre carpet.',
        hook: 'Gilbert and Sullivan fell out over a carpet yet wrote 14 comic operas.'
      },
      {
        id: 'wt_pair_3', category: 'science', difficulty: 'easy',
        question: 'Which Cambridge duo published the double-helix model of DNA in 1953, drawing crucially on Rosalind Franklin\'s Photo 51?',
        answer: 'Watson and Crick',
        distractors: ['Curie and Becquerel', 'Bohr and Heisenberg', 'Pasteur and Koch'],
        explanation: 'James Watson, Francis Crick and Maurice Wilkins shared the 1962 Nobel Prize, four years after Franklin\'s death.',
        hook: 'Watson and Crick modelled DNA\'s double helix in 1953.'
      },
      {
        id: 'wt_pair_4', category: 'world_leaders', difficulty: 'easy',
        question: 'Which pair led the 1804-06 Corps of Discovery across the Louisiana Purchase to the Pacific, guided by Sacagawea?',
        answer: 'Lewis and Clark',
        distractors: ['Stanley and Livingstone', 'Scott and Amundsen', 'Mason and Dixon'],
        explanation: 'President Thomas Jefferson commissioned Meriwether Lewis and William Clark to map the newly purchased American West.',
        hook: 'Lewis and Clark mapped America\'s route to the Pacific.'
      },
      {
        id: 'wt_pair_5', category: 'world_leaders', difficulty: 'easy',
        question: 'Which Depression-era American outlaw couple were ambushed and killed by police on a rural Louisiana road in 1934?',
        answer: 'Bonnie and Clyde',
        distractors: ['Butch and Sundance', 'Frank and Jesse', 'Sacco and Vanzetti'],
        explanation: 'Warren Beatty and Faye Dunaway immortalised Bonnie Parker and Clyde Barrow in Arthur Penn\'s landmark 1967 film.',
        hook: 'Bonnie and Clyde\'s crime spree ended in Louisiana in 1934.'
      }
    ]
  },
  {
    id: 'mystery_zodiac',
    kind: 'mystery',
    title: 'Signs of the Zodiac',
    blurb: 'Four clues from geography, spaceflight, literature and mountains in the stars.',
    questions: [
      {
        id: 'wt_mzod_1', category: 'geography', difficulty: 'easy',
        question: 'Which Tropic lies at roughly 23.5 degrees north of the Equator, marking the Sun\'s northernmost summer solstice overhead point?',
        answer: 'Cancer',
        distractors: ['Capricorn', 'Equinox', 'Meridian'],
        explanation: 'Rockhampton in Queensland sits right on its southern twin, the Tropic of Capricorn.',
        hook: 'Northern Tropic = Cancer; southern Tropic = Capricorn.'
      },
      {
        id: 'wt_mzod_2', category: 'arts_lit', difficulty: 'easy',
        question: 'What is the shared first name of Russian novelist Tolstoy and Oscar-winning actor DiCaprio?',
        answer: 'Leo',
        distractors: ['Ivan', 'Maxim', 'Anton'],
        explanation: 'Leo Tolstoy spent six years writing War and Peace before turning to Anna Karenina.',
        hook: 'Leo Tolstoy and Leonardo DiCaprio.'
      },
      {
        id: 'wt_mzod_3', category: 'science', difficulty: 'medium',
        question: 'Which 1960s NASA human spaceflight programme bridged Mercury and Apollo with two-astronaut capsules and America\'s first spacewalk?',
        answer: 'Gemini',
        distractors: ['Skylab', 'Vostok', 'Artemis'],
        explanation: 'Named for the mythological twins, Project Gemini mastered orbital rendezvous and docking needed for the Moon landings.',
        hook: 'Two-seat capsules between Mercury and Apollo: Project Gemini.'
      },
      {
        id: 'wt_mzod_4', category: 'geography', difficulty: 'hard',
        question: 'Which rugged mountain range runs parallel to Turkey\'s Mediterranean coast — and also lent its name to a classic Ford sedan?',
        answer: 'Taurus',
        distractors: ['Caucasus', 'Zagros', 'Pontic'],
        explanation: 'The Taurus Mountains separate southern Turkey\'s coastal plain from the high Anatolian Plateau.',
        hook: 'The Taurus Mountains frame southern Turkey.'
      },
      {
        id: 'wt_mzod_5', category: 'mythology', difficulty: 'easy',
        question: 'What connects Cancer, Leo, Gemini and Taurus?',
        answer: 'Signs of the Zodiac',
        distractors: ['NASA space missions', 'Latin names of birds', 'Mediterranean winds'],
        explanation: 'Four consecutive astrological signs of the Zodiac (Taurus, Gemini, Cancer, Leo).',
        hook: 'Look to the stars: four consecutive signs of the Zodiac.'
      }
    ]
  },
  {
    id: 'world_currencies',
    kind: 'theme',
    title: 'World currencies',
    blurb: 'Five currencies around the globe and how they got their names.',
    questions: [
      {
        id: 'wt_cur_1', category: 'geography', difficulty: 'easy',
        question: 'Which currency adopted by Japan in 1871 takes its name from a word meaning "round object"?',
        answer: 'Yen',
        distractors: ['Won', 'Yuan', 'Sen'],
        explanation: 'Japan\'s yen, China\'s yuan and Korea\'s won all share the same linguistic root referring to round silver coins.',
        hook: 'Yen means "round" — like a coin.'
      },
      {
        id: 'wt_cur_2', category: 'geography', difficulty: 'easy',
        question: 'Which South African currency introduced in 1961 is named after the gold-rich Witwatersrand ridge around Johannesburg?',
        answer: 'Rand',
        distractors: ['Krugerrand', 'Shilling', 'Pula'],
        explanation: 'The Witwatersrand ("white waters ridge") yielded much of the world\'s mined gold in the 20th century.',
        hook: 'Witwatersrand gave South Africa the rand.'
      },
      {
        id: 'wt_cur_3', category: 'geography', difficulty: 'easy',
        question: 'What is the official currency of Thailand, originally a traditional unit of weight for gold and silver?',
        answer: 'Baht',
        distractors: ['Ringgit', 'Rupiah', 'Kip'],
        explanation: 'Gold shops across Bangkok still price jewellery by the traditional baht weight (about 15.2 grams).',
        hook: 'Spend baht in Bangkok.'
      },
      {
        id: 'wt_cur_4', category: 'geography', difficulty: 'medium',
        question: 'Which Polish currency\'s name literally translates as "golden"?',
        answer: 'Zloty',
        distractors: ['Forint', 'Koruna', 'Leu'],
        explanation: 'Although Poland joined the EU in 2004, it has retained the zloty rather than adopting the euro.',
        hook: 'Zloty means golden in Polish.'
      },
      {
        id: 'wt_cur_5', category: 'geography', difficulty: 'medium',
        question: 'Which currency shared by Morocco and the United Arab Emirates derives its name from the ancient Greek drachma?',
        answer: 'Dirham',
        distractors: ['Dinar', 'Riyal', 'Shekel'],
        explanation: 'Meanwhile, the dinar of Jordan and Kuwait traces back to the Roman silver denarius.',
        hook: 'Greek drachma -> Arabic dirham.'
      }
    ]
  },
  {
    id: 'mystery_book_parts',
    kind: 'mystery',
    title: 'Parts of a book',
    blurb: 'Four clues from anatomy, fashion and botany bound together.',
    questions: [
      {
        id: 'wt_mbk_1', category: 'science', difficulty: 'easy',
        question: 'What is the common name for the column of 33 vertebrae supporting the human back?',
        answer: 'Spine',
        distractors: ['Sternum', 'Pelvis', 'Clavicle'],
        explanation: 'Flexible cartilage discs between the vertebrae absorb shock and let you bend and twist.',
        hook: 'Thirty-three vertebrae form your spine.'
      },
      {
        id: 'wt_mbk_2', category: 'food_drink', difficulty: 'easy',
        question: 'In Britain and Australia, a whole oven-baked potato still in its crispy skin is traditionally called a "___ potato". What word?',
        answer: 'Jacket',
        distractors: ['Coat', 'Pocket', 'Shell'],
        explanation: 'The crisped skin acts like a cosy outer jacket keeping the fluffy interior piping hot.',
        hook: 'Baked in its skin: a jacket potato.'
      },
      {
        id: 'wt_mbk_3', category: 'science', difficulty: 'easy',
        question: 'What is the anatomical name for the pointing finger right next to your thumb?',
        answer: 'Index',
        distractors: ['Middle', 'Ring', 'Pinkie'],
        explanation: 'From Latin "index" meaning pointer or indicator — the same root as "indicate".',
        hook: 'You point with your index finger.'
      },
      {
        id: 'wt_mbk_4', category: 'geography', difficulty: 'easy',
        question: 'Which botanical emblem sits prominently in red at the centre of Canada\'s national flag — a maple ___?',
        answer: 'Leaf',
        distractors: ['Branch', 'Seed', 'Crown'],
        explanation: 'The modern 11-pointed red maple leaf flag was raised for the first time on Parliament Hill in February 1965.',
        hook: 'Canada\'s flag flies an 11-pointed maple leaf.'
      },
      {
        id: 'wt_mbk_5', category: 'arts_lit', difficulty: 'easy',
        question: 'What connects Spine, Jacket, Index and Leaf?',
        answer: 'Parts of a book',
        distractors: ['Parts of a tree', 'Anatomy of a bird', 'Tailoring terms'],
        explanation: 'A hardcover book has a spine, a dust jacket, numbered leaves (pages) and an index at the back.',
        hook: 'Open a hardcover: spine, jacket, leaf and index.'
      }
    ]
  },
  {
    id: 'aussie_music',
    kind: 'theme',
    title: 'Australian music milestones',
    blurb: 'Five songs that defined Australian sound and history.',
    questions: [
      {
        id: 'wt_amsc_1', category: 'aus_history', difficulty: 'easy',
        question: 'Which 1895 bush ballad written by Banjo Paterson near Winton, Queensland is Australia\'s unofficial national anthem?',
        answer: 'Waltzing Matilda',
        distractors: ['Click Go the Shears', 'I Still Call Australia Home', 'Advance Australia Fair'],
        explanation: 'Christina Macpherson played the Scottish tune Craigielee on an autoharp at Dagworth Station while Paterson wrote the lyrics.',
        hook: 'Banjo Paterson penned Waltzing Matilda in outback Queensland.'
      },
      {
        id: 'wt_amsc_2', category: 'pop_culture', difficulty: 'easy',
        question: 'Which 1987 Midnight Oil anthem off the album Diesel and Dust called for Aboriginal land rights and stormed charts worldwide?',
        answer: 'Beds Are Burning',
        distractors: ['Power and the Passion', 'Blue Sky Mine', 'US Forces'],
        explanation: 'Written after the band toured remote Indigenous communities with Warumpi Band, it won Song of the Year at the ARIA Awards.',
        hook: 'How can we dance when our earth is turning? Beds Are Burning.'
      },
      {
        id: 'wt_amsc_3', category: 'pop_culture', difficulty: 'easy',
        question: 'Which 1978 Cold Chisel song written by Don Walker follows a troubled Vietnam veteran returning home to Australia?',
        answer: 'Khe Sanh',
        distractors: ['Flame Trees', 'Bow River', 'Cheap Wine'],
        explanation: 'Despite initially stalling at #41 on the charts after radio bans over its lyrics, it became one of Australia\'s great singalongs.',
        hook: 'I left my heart to the sappers round Khe Sanh.'
      },
      {
        id: 'wt_amsc_4', category: 'pop_culture', difficulty: 'medium',
        question: 'Which 1982 Goanna hit written by Shane Howard at Uluru brought Aboriginal dispossession onto commercial Australian radio?',
        answer: 'Solid Rock',
        distractors: ['Great Southern Land', 'Sounds of Then', 'Reckless'],
        explanation: 'Its chorus "Standing on sacred ground" helped make Solid Rock an enduring classic of Australian rock.',
        hook: 'Goanna\'s Shane Howard wrote Solid Rock after visiting Uluru.'
      },
      {
        id: 'wt_amsc_5', category: 'pop_culture', difficulty: 'medium',
        question: 'Which 1991 Yothu Yindi track co-written with Paul Kelly and Peter Garrett became the first song predominantly in an Indigenous language to chart high in Australia?',
        answer: 'Treaty',
        distractors: ['Tribal Voice', 'Djapana', 'My Island Home'],
        explanation: 'Sparked by frustration when Prime Minister Bob Hawke\'s promised 1988 Barunga treaty stalled, its Filthy Lucre remix packed dancefloors.',
        hook: 'Yothu Yindi put Yolngu Matha on the charts with Treaty.'
      }
    ]
  },
  {
    id: 'mystery_knots',
    kind: 'mystery',
    title: 'Types of knot',
    blurb: 'Four clues from family, spices, oceans and royalty all tied up.',
    questions: [
      {
        id: 'wt_mknt_1', category: 'food_drink', difficulty: 'easy',
        question: 'Which word precedes "Smith" in the name of Australia\'s crisp green apple variety discovered in Eastwood, Sydney in 1868?',
        answer: 'Granny',
        distractors: ['Lady', 'Auntie', 'Mother'],
        explanation: 'Maria Ann "Granny" Smith propagated the chance seedling that grew near a creek on her Ryde orchard.',
        hook: 'Maria Ann Smith gave the world the Granny Smith apple.'
      },
      {
        id: 'wt_mknt_2', category: 'food_drink', difficulty: 'easy',
        question: 'Which strongly aromatic spice — traditionally studded into a Christmas ham — is actually the dried unopened flower bud of an Indonesian tree?',
        answer: 'Clove',
        distractors: ['Cardamom', 'Star anise', 'Nutmeg'],
        explanation: 'Its name comes from Latin "clavus" (nail) because each dried bud resembles a tiny iron tack.',
        hook: 'Nail-shaped flower buds studded into ham: cloves.'
      },
      {
        id: 'wt_mknt_3', category: 'geography', difficulty: 'easy',
        question: 'What is the general term for a ridge of coral, rock or sand lying at or just beneath the surface of the sea?',
        answer: 'Reef',
        distractors: ['Atoll', 'Shoal', 'Trench'],
        explanation: 'Queensland\'s Great Barrier Reef is the world\'s largest coral reef system, stretching over 2,300 kilometres.',
        hook: 'Great Barrier Reef: a vast coral ridge.'
      },
      {
        id: 'wt_mknt_4', category: 'world_leaders', difficulty: 'easy',
        question: 'Which Berkshire castle surname did King George V adopt as the British royal house name in 1917?',
        answer: 'Windsor',
        distractors: ['Tudor', 'Hanover', 'Stuart'],
        explanation: 'Anti-German sentiment during World War I prompted the family to drop Saxe-Coburg and Gotha in favour of Windsor.',
        hook: 'George V renamed the royal house Windsor in 1917.'
      },
      {
        id: 'wt_mknt_5', category: 'sports', difficulty: 'medium',
        question: 'What connects Granny, Clove, Reef and Windsor?',
        answer: 'Types of knot',
        distractors: ['Sailing vessels', 'English apple varieties', 'Crown jewels'],
        explanation: 'Granny knot, clove hitch, reef knot and Windsor (necktie) knot — four classic knots.',
        hook: 'Tie one on: granny, clove hitch, reef and Windsor knots.'
      }
    ]
  },
  {
    id: 'geography_quirks',
    kind: 'theme',
    title: 'Border & geography quirks',
    blurb: 'Five map oddities that stump even seasoned geography buffs.',
    questions: [
      {
        id: 'wt_gqrk_1', category: 'geography', difficulty: 'easy',
        question: 'Which mountainous southern African kingdom is completely surrounded on every side by South Africa?',
        answer: 'Lesotho',
        distractors: ['Eswatini', 'Botswana', 'Malawi'],
        explanation: 'Lesotho is the largest of only three enclaved countries in the world (with San Marino and Vatican City), and its lowest point is 1,400m high.',
        hook: 'Lesotho sits completely inside South Africa.'
      },
      {
        id: 'wt_gqrk_2', category: 'geography', difficulty: 'medium',
        question: 'Which Russian Baltic exclave sits wedged between Poland and Lithuania, detached from the rest of Russia?',
        answer: 'Kaliningrad',
        distractors: ['Vladivostok', 'Murmansk', 'Karelia'],
        explanation: 'Formerly the East Prussian city of Konigsberg (home of philosopher Immanuel Kant), it was annexed by the USSR in 1945.',
        hook: 'Kaliningrad is Russia\'s detached Baltic exclave.'
      },
      {
        id: 'wt_gqrk_3', category: 'geography', difficulty: 'medium',
        question: 'What is the nickname of the Oceanic Pole of Inaccessibility in the South Pacific, where the nearest humans are often on the International Space Station?',
        answer: 'Point Nemo',
        distractors: ['Cape Disappointment', 'Null Island', 'Mariana Point'],
        explanation: 'Named after Jules Verne\'s Captain Nemo, it lies 2,688 km from the nearest land and doubles as a spacecraft graveyard.',
        hook: 'Point Nemo is the loneliest spot in the ocean.'
      },
      {
        id: 'wt_gqrk_4', category: 'geography', difficulty: 'medium',
        question: 'Because Earth bulges at the Equator, which Ecuadorian volcano\'s summit is actually farther from the centre of the Earth than Mount Everest?',
        answer: 'Chimborazo',
        distractors: ['Cotopaxi', 'Aconcagua', 'Huascaran'],
        explanation: 'Although Everest stands taller above sea level, Chimborazo\'s equatorial perch puts its peak over 2 kilometres farther from Earth\'s core.',
        hook: 'Earth\'s equatorial bulge puts Chimborazo closest to the stars.'
      },
      {
        id: 'wt_gqrk_5', category: 'geography', difficulty: 'hard',
        question: 'Which desert trapezoid between Egypt and Sudan is the largest habitable patch of land on Earth claimed by neither neighbour?',
        answer: 'Bir Tawil',
        distractors: ['Halaib Triangle', 'Western Sahara', 'Transnistria'],
        explanation: 'Because both Egypt and Sudan want the richer coastal Halaib Triangle instead, each accepts the map boundary that leaves Bir Tawil to the other.',
        hook: 'Nobody wants Bir Tawil because claiming it forfeits the Halaib Triangle.'
      }
    ]
  },
  {
    id: 'mystery_before_paper',
    kind: 'mystery',
    title: 'Words before "paper"',
    blurb: 'Four clues from beaches, bricks, biology and insects with a flat finish.',
    questions: [
      {
        id: 'wt_mpap_1', category: 'science', difficulty: 'easy',
        question: 'Which granular material made mostly of tiny quartz grains is melted at high heat to manufacture glass?',
        answer: 'Sand',
        distractors: ['Chalk', 'Clay', 'Shale'],
        explanation: 'Heating silica-rich sand with soda ash and limestone yields clear window glass.',
        hook: 'Melted quartz sand becomes glass.'
      },
      {
        id: 'wt_mpap_2', category: 'world_leaders', difficulty: 'easy',
        question: 'What type of defensive barrier did Roman Emperor Hadrian build across northern Britain in AD 122?',
        answer: 'Wall',
        distractors: ['Moat', 'Trench', 'Tower'],
        explanation: 'Stretching 117 kilometres from the Irish Sea to the North Sea, Hadrian\'s Wall marked Rome\'s north-western frontier.',
        hook: 'Hadrian built a 117-km wall across northern Britain.'
      },
      {
        id: 'wt_mpap_3', category: 'science', difficulty: 'easy',
        question: 'In biology, what term describes an organised group of similar cells working together, such as muscle or nerve ___?',
        answer: 'Tissue',
        distractors: ['Organelle', 'Plasma', 'Matrix'],
        explanation: 'Tissues assemble into organs, which in turn work together in organ systems.',
        hook: 'Groups of similar cells form tissue.'
      },
      {
        id: 'wt_mpap_4', category: 'science', difficulty: 'easy',
        question: 'Which common two-winged insect of the order Diptera — including Drosophila — became a cornerstone of genetics research?',
        answer: 'Fly',
        distractors: ['Wasp', 'Beetle', 'Moth'],
        explanation: 'Fruit flies breed in days and share roughly 60 percent of their genes with humans, earning six Nobel Prizes for researchers.',
        hook: 'Drosophila is the humble fruit fly.'
      },
      {
        id: 'wt_mpap_5', category: 'language', difficulty: 'medium',
        question: 'What connects Sand, Wall, Tissue and Fly?',
        answer: 'Words before "paper"',
        distractors: ['Words before "board"', 'Words after "stone"', 'Household pests'],
        explanation: 'Sandpaper, wallpaper, tissue paper and flypaper — all four go right before "paper".',
        hook: 'Sandpaper, wallpaper, tissue paper, flypaper.'
      }
    ]
  },
  {
    id: 'kings_queens_rivals',
    kind: 'theme',
    title: 'Kings, queens & rivals',
    blurb: 'Five larger-than-life rulers from antiquity to early modern Europe.',
    questions: [
      {
        id: 'wt_kqr_1', category: 'world_leaders', difficulty: 'easy',
        question: 'Which Ptolemaic queen was the first ruler of her Macedonian Greek dynasty to actually learn to speak Egyptian?',
        answer: 'Cleopatra',
        distractors: ['Nefertiti', 'Hatshepsut', 'Berenice'],
        explanation: 'Cleopatra VII reportedly spoke up to nine languages — and lived closer in time to the Moon landing than to the building of the Great Pyramid.',
        hook: 'Cleopatra spoke nine languages and outlived the pyramids by millennia.'
      },
      {
        id: 'wt_kqr_2', category: 'world_leaders', difficulty: 'easy',
        question: 'Which Tudor monarch broke with Rome to annul his marriage to Catherine of Aragon, sparking the English Reformation?',
        answer: 'Henry VIII',
        distractors: ['Edward VI', 'Henry VII', 'James I'],
        explanation: 'His six marriages are remembered by the grim schoolyard rhyme: divorced, beheaded, died; divorced, beheaded, survived.',
        hook: 'Six wives and the Church of England: Henry VIII.'
      },
      {
        id: 'wt_kqr_3', category: 'world_leaders', difficulty: 'medium',
        question: 'Which German-born princess overthrew her husband Peter III in 1762 to become Russia\'s longest-ruling female monarch?',
        answer: 'Catherine the Great',
        distractors: ['Empress Elizabeth', 'Maria Theresa', 'Queen Christina'],
        explanation: 'She corresponded with Voltaire, founded the Hermitage Museum\'s art collection and dramatically expanded the Russian Empire.',
        hook: 'Prussian-born Sophie became Catherine the Great.'
      },
      {
        id: 'wt_kqr_4', category: 'world_leaders', difficulty: 'medium',
        question: 'Which 14th-century emperor of Mali distributed so much gold on his 1324 pilgrimage to Mecca that he depressed Cairo\'s economy for a decade?',
        answer: 'Mansa Musa',
        distractors: ['Sundiata Keita', 'Askia Mohammad', 'Haile Selassie'],
        explanation: 'Historians still rank Mansa Musa among the wealthiest individuals ever to have lived, and his rule turned Timbuktu into a centre of scholarship.',
        hook: 'Mansa Musa\'s golden hajj crashed Cairo\'s gold price.'
      },
      {
        id: 'wt_kqr_5', category: 'world_leaders', difficulty: 'medium',
        question: 'Which queen of the Iceni tribe led a ferocious uprising in AD 60-61 that burned Roman Londinium, Colchester and St Albans?',
        answer: 'Boudica',
        distractors: ['Cartimandua', 'Zenobia', 'Tomyris'],
        explanation: 'A bronze statue of Boudica in her chariot now stands right beside Westminster Bridge in London.',
        hook: 'Iceni queen Boudica razed Roman London.'
      }
    ]
  },
  {
    id: 'mystery_aussie_cities',
    kind: 'mystery',
    title: 'Australian cities with famous namesakes',
    blurb: 'Four clues from evolution, England, Scotland and New York State that all land in Australia.',
    questions: [
      {
        id: 'wt_mcit_1', category: 'science', difficulty: 'easy',
        question: 'What was the surname of the English naturalist who published On the Origin of Species in 1859?',
        answer: 'Darwin',
        distractors: ['Wallace', 'Huxley', 'Lyell'],
        explanation: 'Captain John Lort Stokes named Port Darwin in 1839 after his former HMS Beagle shipmate.',
        hook: 'Charles Darwin gave the NT capital its name.'
      },
      {
        id: 'wt_mcit_2', category: 'geography', difficulty: 'easy',
        question: 'Which northern English city on the River Tyne is home to the Magpies of the Premier League and the Tyne Bridge?',
        answer: 'Newcastle',
        distractors: ['Sunderland', 'Leeds', 'Sheffield'],
        explanation: 'Britain\'s Tyne Bridge and the Sydney Harbour Bridge were both built by the same Middlesbrough engineering firm, Dorman Long.',
        hook: 'Newcastle upon Tyne has a coal-port twin in NSW.'
      },
      {
        id: 'wt_mcit_3', category: 'geography', difficulty: 'medium',
        question: 'Which historic Scottish city on the River Tay served as Scotland\'s medieval capital and hosted the crowning of kings at nearby Scone?',
        answer: 'Perth',
        distractors: ['Stirling', 'Dundee', 'Inverness'],
        explanation: 'Governor James Stirling named Western Australia\'s capital in 1829 after Sir George Murray\'s Scottish parliamentary seat of Perthshire.',
        hook: 'Scotland\'s Perth on the Tay named WA\'s capital.'
      },
      {
        id: 'wt_mcit_4', category: 'geography', difficulty: 'easy',
        question: 'What is the state capital of New York?',
        answer: 'Albany',
        distractors: ['Buffalo', 'Syracuse', 'Rochester'],
        explanation: 'Sitting on the Hudson River north of New York City, Albany shares its name with WA\'s oldest European settlement.',
        hook: 'New York\'s capital is Albany — just like WA\'s southern port.'
      },
      {
        id: 'wt_mcit_5', category: 'geography', difficulty: 'easy',
        question: 'What connects Darwin, Newcastle, Perth and Albany?',
        answer: 'Australian cities',
        distractors: ['Scottish towns', 'First Fleet ships', 'Pacific islands'],
        explanation: 'Darwin (NT), Newcastle (NSW), Perth (WA) and Albany (WA) are all Australian cities sharing names with famous global counterparts.',
        hook: 'Every one of them is an Australian city too.'
      }
    ]
  }
];
