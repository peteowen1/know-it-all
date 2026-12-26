// Handcrafted Only Connect-style Missing Link puzzles (1-60).
// Clues run from cryptic / rarest (Clue 1, 4 pts) to clearest (Clue 4, 1 pt).

export const MISSING_LINKS_A = [
  {
    id: 'ml_001', kind: 'wordplay',
    clues: ['Sole', 'Tongue', 'Heel', 'Lace'],
    link: 'Parts of a shoe',
    decoys: ['Parts of a river', 'Parts of a guitar', 'Parts of a saddle'],
    note: 'Sole, tongue, heel and lace are all parts of a shoe.'
  },
  {
    id: 'ml_002', kind: 'aussie',
    clues: ['King', 'Clare', 'Orange', 'Barossa'],
    link: 'Australian wine regions',
    decoys: ['Tasmanian rivers', 'Melbourne Cup winners', 'Australian mountain ranges'],
    note: 'King Valley, Clare Valley, Orange and Barossa Valley are renowned Australian wine regions.'
  },
  {
    id: 'ml_003', kind: 'culture',
    clues: ['Strand', 'Whitehall', 'Fleet Street', 'Mayfair'],
    link: 'London Monopoly properties',
    decoys: ['Circle line stations', 'Dickens novel settings', 'Thames bridges'],
    note: 'All four are classic squares on the standard British Monopoly board.'
  },
  {
    id: 'ml_004', kind: 'wordplay',
    clues: ['Swan', 'Box', 'Market', 'Friday'],
    link: 'Words that follow "Black"',
    decoys: ['Words that follow "Blue"', 'Words before "board"', 'Words that follow "Red"'],
    note: 'Black swan, black box, black market and Black Friday.'
  },
  {
    id: 'ml_005', kind: 'aussie',
    clues: ['Watson', 'Fisher', 'Page', 'Whitlam'],
    link: 'Australian prime ministers',
    decoys: ['Australian Test cricket captains', 'First Fleet captains', 'Archibald Prize winners'],
    note: 'Chris Watson, Andrew Fisher, Earle Page and Gough Whitlam all served as Prime Minister.'
  },
  {
    id: 'ml_006', kind: 'science',
    clues: ['Mercury', 'Lead', 'Iron', 'Silver'],
    link: 'Chemical elements with Latin symbols',
    decoys: ['Alloys made with copper', 'Planets and moons', 'Minerals on the Mohs scale'],
    note: 'Hg (hydrargyrum), Pb (plumbum), Fe (ferrum) and Ag (argentum).'
  },
  {
    id: 'ml_007', kind: 'aussie',
    clues: ['Cheddar', 'Venetian', 'Kingston', 'Monte Carlo'],
    link: 'Classic Arnott\'s biscuits',
    decoys: ['European holiday resorts', 'Horse racing classics', 'Varieties of cheese'],
    note: 'All four are iconic biscuits from the Arnott\'s tin.'
  },
  {
    id: 'ml_008', kind: 'culture',
    clues: ['Plum', 'Peacock', 'Scarlett', 'Mustard'],
    link: 'Cluedo suspects',
    decoys: ['Shades of Pantone', 'Shakespeare characters', 'Cocktail ingredients'],
    note: 'Professor Plum, Mrs Peacock, Miss Scarlett and Colonel Mustard.'
  },
  {
    id: 'ml_009', kind: 'wordplay',
    clues: ['Curve', 'Cannon', 'Crystal', 'Wrecking'],
    link: 'Words before "ball"',
    decoys: ['Words before "stone"', 'Words before "glass"', 'Words before "line"'],
    note: 'Curveball, cannonball, crystal ball and wrecking ball.'
  },
  {
    id: 'ml_010', kind: 'places',
    clues: ['Albany', 'Perth', 'Newcastle', 'Darwin'],
    link: 'Australian cities with famous overseas namesakes',
    decoys: ['Scottish university towns', 'English ports', 'Canadian capitals'],
    note: 'Albany (NY), Perth (Scotland), Newcastle (UK) and Charles Darwin all share names with Australian cities.'
  },
  {
    id: 'ml_011', kind: 'sport',
    clues: ['Point', 'Cover', 'Gully', 'Slip'],
    link: 'Cricket fielding positions',
    decoys: ['Rugby union set plays', 'Sailing manoeuvres', 'Tennis court zones'],
    note: 'All four sit on the off side around the batter in cricket.'
  },
  {
    id: 'ml_012', kind: 'wordplay',
    clues: ['Armadillo', 'Liverpool', 'Chinatown', 'Backgammon'],
    link: 'Words starting with a body part',
    decoys: ['Words hiding an animal', 'Port cities worldwide', 'Board game names'],
    note: 'Arm-adillo, Liver-pool, Chin-atown and Back-gammon.'
  },
  {
    id: 'ml_013', kind: 'culture',
    clues: ['Screwdriver', 'Cosmopolitan', 'Manhattan', 'Margarita'],
    link: 'Classic cocktails',
    decoys: ['1950s Broadway hits', 'New York landmarks', 'Types of magazine'],
    note: 'Four staples on any classic bar menu.'
  },
  {
    id: 'ml_014', kind: 'science',
    clues: ['Stapes', 'Incus', 'Malleus', 'Cochlea'],
    link: 'Parts of the human ear',
    decoys: ['Bones of the hand', 'Parts of the brain', 'Muscles of the neck'],
    note: 'The three tiny middle-ear ossicles plus the spiral inner-ear cochlea.'
  },
  {
    id: 'ml_015', kind: 'wordplay',
    clues: ['Won', 'Too', 'Fore', 'Ate'],
    link: 'Homophones of numbers',
    decoys: ['Golf scoring words', 'Asian currencies', 'Past-tense irregular verbs'],
    note: 'They sound like one, two, four and eight.'
  },
  {
    id: 'ml_016', kind: 'aussie',
    clues: ['Snowy', 'Darling', 'Swan', 'Murray'],
    link: 'Australian rivers',
    decoys: ['Sydney Harbour ferries', 'Outback highways', 'Alpine ski runs'],
    note: 'Four major rivers flowing across New South Wales, Victoria and Western Australia.'
  },
  {
    id: 'ml_017', kind: 'culture',
    clues: ['Othello', 'Tempest', 'Hamlet', 'Macbeth'],
    link: 'Shakespeare plays',
    decoys: ['Verdi operas', 'Board game titles', 'Mythical kings'],
    note: 'Four cornerstone plays from the First Folio.'
  },
  {
    id: 'ml_018', kind: 'wordplay',
    clues: ['Fly', 'Tissue', 'Wall', 'Sand'],
    link: 'Words before "paper"',
    decoys: ['Words before "board"', 'Words before "house"', 'Words before "stone"'],
    note: 'Flypaper, tissue paper, wallpaper and sandpaper.'
  },
  {
    id: 'ml_019', kind: 'sport',
    clues: ['Albatross', 'Eagle', 'Birdie', 'Bogey'],
    link: 'Golf scores relative to par',
    decoys: ['Birds of prey', 'Aviation call signs', 'Nautical flags'],
    note: '-3, -2, -1 and +1 relative to par on a hole.'
  },
  {
    id: 'ml_020', kind: 'science',
    clues: ['Cirrus', 'Stratus', 'Cumulus', 'Nimbus'],
    link: 'Types of cloud',
    decoys: ['Harry Potter brooms', 'Latin wind gods', 'Layers of rock'],
    note: 'The four classical cloud types named by Luke Howard in 1802.'
  },
  {
    id: 'ml_021', kind: 'culture',
    clues: ['Sloth', 'Pride', 'Wrath', 'Greed'],
    link: 'Seven deadly sins',
    decoys: ['Collective nouns for animals', 'Tarot major arcana', 'Four horsemen'],
    note: 'Four of the classical seven deadly sins.'
  },
  {
    id: 'ml_022', kind: 'places',
    clues: ['Bass', 'Cook', 'Bering', 'Hormuz'],
    link: 'World straits',
    decoys: ['18th-century explorers', 'Deep ocean trenches', 'Sub-Antarctic islands'],
    note: 'Bass Strait, Cook Strait, Bering Strait and the Strait of Hormuz.'
  },
  {
    id: 'ml_023', kind: 'wordplay',
    clues: ['Pant', 'Brat', 'Cowl', 'Gape'],
    link: 'Drop the first letter to get an animal',
    decoys: ['Anagrams of birds', 'Words that follow "cat"', 'Archaic items of clothing'],
    note: 'Ant, rat, owl and ape.'
  },
  {
    id: 'ml_024', kind: 'aussie',
    clues: ['Saint', 'Demon', 'Cat', 'Magpie'],
    link: 'AFL club nicknames',
    decoys: ['NRL club mascots', 'Characters in folklore', 'Classic Aussie racehorses'],
    note: 'St Kilda Saints, Melbourne Demons, Geelong Cats and Collingwood Magpies.'
  },
  {
    id: 'ml_025', kind: 'culture',
    clues: ['Leaf', 'Index', 'Jacket', 'Spine'],
    link: 'Parts of a book',
    decoys: ['Parts of a tree', 'Anatomy of a bird', 'Parts of a suit'],
    note: 'Every hardcover book has leaves, an index, a dust jacket and a spine.'
  },
  {
    id: 'ml_026', kind: 'wordplay',
    clues: ['Radar', 'Civic', 'Level', 'Kayak'],
    link: 'Palindromes',
    decoys: ['Honda car models', 'Navigation tools', 'Words from Inuit languages'],
    note: 'Every one reads the exact same forwards and backwards.'
  },
  {
    id: 'ml_027', kind: 'science',
    clues: ['Foot', 'Stone', 'Knot', 'Watt'],
    link: 'Units of measurement',
    decoys: ['Sailing terms', 'Parts of a harbour', 'Old English coins'],
    note: 'Length, weight (14 lb), nautical speed and electrical power.'
  },
  {
    id: 'ml_028', kind: 'culture',
    clues: ['Granny', 'Clove', 'Reef', 'Windsor'],
    link: 'Types of knot',
    decoys: ['Apple varieties', 'British royal titles', 'Spices and herbs'],
    note: 'Granny knot, clove hitch, reef knot and Windsor necktie knot.'
  },
  {
    id: 'ml_029', kind: 'wordplay',
    clues: ['Press', 'Horn', 'Toast', 'Fries'],
    link: 'Words that follow "French"',
    decoys: ['Words that follow "Dutch"', 'Words that follow "English"', 'Cafe menu items'],
    note: 'French press, French horn, French toast and French fries.'
  },
  {
    id: 'ml_030', kind: 'places',
    clues: ['Simpson', 'Gibson', 'Tanami', 'Great Victoria'],
    link: 'Australian deserts',
    decoys: ['Outback cattle stations', 'Australian mountain ranges', 'Salt lakes in WA'],
    note: 'Four of the vast arid deserts spanning Australia\'s interior.'
  },
  {
    id: 'ml_031', kind: 'culture',
    clues: ['Mocha', 'Piccolo', 'Americano', 'Latte'],
    link: 'Coffee orders',
    decoys: ['Italian musical terms', 'Mediterranean ports', 'Ice cream flavours'],
    note: 'Four staples on a cafe espresso board.'
  },
  {
    id: 'ml_032', kind: 'sport',
    clues: ['Love', 'Deuce', 'Fault', 'Ace'],
    link: 'Tennis scoring and play terms',
    decoys: ['Playing card slang', 'Poker hands', 'Bridge bidding calls'],
    note: 'Four everyday terms called out by a tennis chair umpire.'
  },
  {
    id: 'ml_033', kind: 'wordplay',
    clues: ['Oven', 'Uncle', 'Auction', 'Courage'],
    link: 'Words that follow "Dutch"',
    decoys: ['Words that follow "French"', 'Words that follow "Double"', 'Words that follow "Blind"'],
    note: 'Dutch oven, Dutch uncle, Dutch auction and Dutch courage.'
  },
  {
    id: 'ml_034', kind: 'culture',
    clues: ['Tango', 'Golf', 'Hotel', 'Whiskey'],
    link: 'NATO phonetic alphabet words',
    decoys: ['Holiday resort activities', 'James Bond films', 'Ballroom dances'],
    note: 'T for Tango, G for Golf, H for Hotel and W for Whiskey.'
  },
  {
    id: 'ml_035', kind: 'science',
    clues: ['Delta', 'Sigma', 'Omega', 'Alpha'],
    link: 'Letters of the Greek alphabet',
    decoys: ['Airline brands', 'Swiss watchmakers', 'River landforms'],
    note: 'Four familiar Greek letters used across science, maths and business.'
  },
  {
    id: 'ml_036', kind: 'aussie',
    clues: ['Echidna', 'Lyrebird', 'Platypus', 'Emu'],
    link: 'Animals on Australian coins',
    decoys: ['Endangered Tasmanian species', 'Nocturnal marsupials', 'Symbols on state flags'],
    note: '5c (echidna), 10c (lyrebird), 20c (platypus) and 50c (emu with kangaroo).'
  },
  {
    id: 'ml_037', kind: 'wordplay',
    clues: ['Bee', 'Sea', 'Tea', 'Pea'],
    link: 'Homophones of letters of the alphabet',
    decoys: ['Three-letter Scrabble hooks', 'Things found on a farm', 'Words rhyming with "key"'],
    note: 'They sound like B, C, T and P.'
  },
  {
    id: 'ml_038', kind: 'culture',
    clues: ['Triangle', 'Organ', 'Recorder', 'Horn'],
    link: 'Musical instruments',
    decoys: ['Anatomy terms', 'Geometry shapes', 'Courtroom roles'],
    note: 'Percussion, keyboard, woodwind and brass — all masquerading as other words.'
  },
  {
    id: 'ml_039', kind: 'places',
    clues: ['Taurus', 'Gemini', 'Cancer', 'Leo'],
    link: 'Consecutive signs of the Zodiac',
    decoys: ['NASA spaceflight programs', 'Mountain ranges', 'Latin names of constellations'],
    note: 'Taurus, Gemini, Cancer and Leo run straight from April through August.'
  },
  {
    id: 'ml_040', kind: 'wordplay',
    clues: ['Chair', 'Clip', 'Dear', 'Crib'],
    link: 'Drop the first letter to get a body part',
    decoys: ['Things in a nursery', 'Words before "board"', 'Office stationery'],
    note: 'Hair, lip, ear and rib.'
  },
  {
    id: 'ml_041', kind: 'sport',
    clues: ['Driver', 'Wedge', 'Iron', 'Putter'],
    link: 'Types of golf club',
    decoys: ['Workshop tools', 'Kitchen utensils', 'Types of cheese'],
    note: 'From tee shot to the final tap-in on the green.'
  },
  {
    id: 'ml_042', kind: 'aussie',
    clues: ['Bruny', 'Rottnest', 'Kangaroo', 'Fraser'],
    link: 'Australian islands',
    decoys: ['National parks in WA', 'Australian lighthouses', 'Famous shipwrecks'],
    note: 'Four islands ringing Tasmania, WA, South Australia and Queensland.'
  },
  {
    id: 'ml_043', kind: 'culture',
    clues: ['Spade', 'Club', 'Diamond', 'Heart'],
    link: 'Suits in a standard deck of cards',
    decoys: ['Gardening tools', 'Gemstones and minerals', 'Golf tournament prizes'],
    note: 'The four French card suits standardised in the late 15th century.'
  },
  {
    id: 'ml_044', kind: 'wordplay',
    clues: ['Case', 'Feet', 'Shoulder', 'Turkey'],
    link: 'Words that follow "Cold"',
    decoys: ['Words that follow "Hot"', 'Words that follow "Hard"', 'Words that follow "Sweet"'],
    note: 'Cold case, cold feet, cold shoulder and cold turkey.'
  },
  {
    id: 'ml_045', kind: 'science',
    clues: ['Argon', 'Neon', 'Krypton', 'Xenon'],
    link: 'Noble gases on the periodic table',
    decoys: ['Fictional planets', 'Types of laser', 'Greenhouse gases'],
    note: 'Group 18 elements famous for being colourless, odourless and unreactive.'
  },
  {
    id: 'ml_046', kind: 'culture',
    clues: ['Thimble', 'Boot', 'Top Hat', 'Iron'],
    link: 'Classic Monopoly playing tokens',
    decoys: ['Items in a tailor\'s shop', 'Victorian household antiques', 'Cluedo weapons'],
    note: 'Four of the original pewter tokens players fought over on the Monopoly board.'
  },
  {
    id: 'ml_047', kind: 'places',
    clues: ['Utrecht', 'Delft', 'Leiden', 'Haarlem'],
    link: 'Dutch cities',
    decoys: ['Belgian brewing towns', 'German university cities', 'New York neighbourhoods'],
    note: 'Four historic cities in the Netherlands (and Haarlem even named Manhattan\'s Harlem).'
  },
  {
    id: 'ml_048', kind: 'wordplay',
    clues: ['Veto', 'Dial', 'Money', 'Knife'],
    link: 'Words that follow "Pocket"',
    decoys: ['Words that follow "Paper"', 'Words that follow "Hand"', 'Words that follow "Back"'],
    note: 'Pocket veto, pocket dial, pocket money and pocket knife.'
  },
  {
    id: 'ml_049', kind: 'aussie',
    clues: ['Bronte', 'Coogee', 'Manly', 'Bondi'],
    link: 'Sydney beaches',
    decoys: ['Famous literary families', 'Melbourne suburbs', 'Sydney Harbour islands'],
    note: 'Four iconic stretches of sand along Sydney\'s coast.'
  },
  {
    id: 'ml_050', kind: 'places',
    clues: ['Dirham', 'Zloty', 'Baht', 'Rand'],
    link: 'World currencies',
    decoys: ['Middle Eastern spices', 'Ancient units of weight', 'European languages'],
    note: 'Spent in Morocco/UAE, Poland, Thailand and South Africa.'
  },
  {
    id: 'ml_051', kind: 'wordplay',
    clues: ['Trail', 'Tiger', 'Weight', 'Plane'],
    link: 'Words that follow "Paper"',
    decoys: ['Words that follow "Magic"', 'Words that follow "Silver"', 'Words that follow "Iron"'],
    note: 'Paper trail, paper tiger, paperweight and paper plane.'
  },
  {
    id: 'ml_052', kind: 'culture',
    clues: ['Lira', 'Peseta', 'Drachma', 'Guilder'],
    link: 'European currencies replaced by the euro',
    decoys: ['Ancient Roman coins', 'Types of Mediterranean ship', 'Traditional dances'],
    note: 'Italy, Spain, Greece and the Netherlands all retired these currencies for the euro.'
  },
  {
    id: 'ml_053', kind: 'sport',
    clues: ['Epee', 'Sabre', 'Parry', 'Lunge'],
    link: 'Fencing terms',
    decoys: ['Ballet positions', 'Medieval siege weapons', 'Chess openings'],
    note: 'Weapons and classic moves on the fencing piste.'
  },
  {
    id: 'ml_054', kind: 'science',
    clues: ['Quasar', 'Pulsar', 'Nebula', 'Asteroid'],
    link: 'Astronomical objects',
    decoys: ['1980s arcade games', 'Subatomic particles', 'Types of radio wave'],
    note: 'Deep-space phenomena and rocky bodies studied by astronomers.'
  },
  {
    id: 'ml_055', kind: 'aussie',
    clues: ['Hall', 'Gardiner', 'Thunderbolt', 'Kelly'],
    link: 'Australian bushrangers',
    decoys: ['Australian gold rush towns', 'Early colonial governors', 'Victorian railway lines'],
    note: 'Ben Hall, Frank Gardiner, Captain Thunderbolt and Ned Kelly.'
  },
  {
    id: 'ml_056', kind: 'wordplay',
    clues: ['Redwood', 'Bluebell', 'Greenhouse', 'Blackberry'],
    link: 'Words starting with a colour',
    decoys: ['National parks in California', 'Types of British wildflower', 'Tech company names'],
    note: 'Red-wood, Blue-bell, Green-house and Black-berry.'
  },
  {
    id: 'ml_057', kind: 'culture',
    clues: ['Pip', 'Fagin', 'Twist', 'Scrooge'],
    link: 'Charles Dickens characters',
    decoys: ['Victorian stage magicians', '19th-century racehorses', 'Sherlock Holmes villains'],
    note: 'From Great Expectations, Oliver Twist and A Christmas Carol.'
  },
  {
    id: 'ml_058', kind: 'places',
    clues: ['Cochin', 'Poona', 'Calcutta', 'Bombay'],
    link: 'Indian cities known by former English names',
    decoys: ['Sri Lankan tea regions', 'Ports of the Silk Road', 'Types of Indian curry'],
    note: 'Now Kochi, Pune, Kolkata and Mumbai.'
  },
  {
    id: 'ml_059', kind: 'wordplay',
    clues: ['Lining', 'Screen', 'Tongue', 'Spoon'],
    link: 'Words that follow "Silver"',
    decoys: ['Words that follow "Gold"', 'Words that follow "White"', 'Words that follow "Blue"'],
    note: 'Silver lining, silver screen, silver tongue and silver spoon.'
  },
  {
    id: 'ml_060', kind: 'sport',
    clues: ['Goolagong', 'Laver', 'Hewitt', 'Barty'],
    link: 'Australian Wimbledon singles champions',
    decoys: ['Australian Olympic swimmers', 'Australian Test captains', 'Brownlow Medallists'],
    note: 'Four Australian icons who lifted singles trophies at the All England Club.'
  }
];
