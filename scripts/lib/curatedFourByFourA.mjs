// Handcrafted NYT Connections / Only Connect style Four by Four boards (1-60).
// Every board has 16 crisp 1-2 word tiles, strict Yellow -> Green -> Blue -> Purple
// progression (levels 1-4), and intentional cross-group red herrings where noted.

export const CURATED_FBF_A = [
  {
    groups: [
      { level: 1, label: 'Parts of a shoe', items: ['Tongue', 'Sole', 'Heel', 'Lace'] },
      { level: 2, label: 'Flatfish', items: ['Flounder', 'Halibut', 'Plaice', 'Turbot'] },
      { level: 3, label: 'Australian prime ministers', items: ['Hawke', 'Keating', 'Howard', 'Whitlam'] },
      { level: 4, label: '___ ball', items: ['Cannon', 'Crystal', 'Curve', 'Wrecking'] }
    ],
    decoy: { tile: 'Sole', also: 'Flatfish' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for sly', items: ['Cunning', 'Crafty', 'Shrewd', 'Wily'] },
      { level: 2, label: 'Classic Arnott\'s biscuits', items: ['Monte Carlo', 'Kingston', 'Iced VoVo', 'Mint Slice'] },
      { level: 3, label: 'World capitals', items: ['Lima', 'Riga', 'Bern', 'Oslo'] },
      { level: 4, label: 'Black ___', items: ['Box', 'Swan', 'Friday', 'Market'] }
    ],
    decoy: { tile: 'Kingston', also: 'World capitals' }
  },
  {
    groups: [
      { level: 1, label: 'Ways to cook eggs', items: ['Poach', 'Scramble', 'Fry', 'Boil'] },
      { level: 2, label: 'Cricket fielding positions', items: ['Slip', 'Gully', 'Cover', 'Point'] },
      { level: 3, label: 'Australian cities', items: ['Hobart', 'Perth', 'Cairns', 'Geelong'] },
      { level: 4, label: 'Famous scientists', items: ['Darwin', 'Curie', 'Newton', 'Tesla'] }
    ],
    decoy: { tile: 'Darwin', also: 'Australian cities' }
  },
  {
    groups: [
      { level: 1, label: 'Things in a toolbox', items: ['Hammer', 'Wrench', 'Chisel', 'Pliers'] },
      { level: 2, label: 'Things with teeth', items: ['Comb', 'Saw', 'Zipper', 'Gear'] },
      { level: 3, label: 'Chess pieces', items: ['Rook', 'Bishop', 'Knight', 'Pawn'] },
      { level: 4, label: '___ paper', items: ['Sand', 'Tissue', 'Wall', 'Toilet'] }
    ],
    decoy: { tile: 'Saw', also: 'Things in a toolbox' }
  },
  {
    groups: [
      { level: 1, label: 'Coffee orders', items: ['Latte', 'Mocha', 'Espresso', 'Piccolo'] },
      { level: 2, label: 'Woodwind instruments', items: ['Flute', 'Oboe', 'Clarinet', 'Bassoon'] },
      { level: 3, label: 'Things that are pitched', items: ['Tent', 'Idea', 'Roof', 'Voice'] },
      { level: 4, label: 'Homophones of numbers', items: ['Won', 'Too', 'Fore', 'Ate'] }
    ],
    decoy: { tile: 'Piccolo', also: 'Woodwind instruments' }
  },
  {
    groups: [
      { level: 1, label: 'Shades of red', items: ['Crimson', 'Scarlet', 'Maroon', 'Burgundy'] },
      { level: 2, label: 'French wine regions', items: ['Bordeaux', 'Alsace', 'Loire', 'Champagne'] },
      { level: 3, label: 'Monopoly squares', items: ['Mayfair', 'Whitehall', 'Strand', 'Fleet'] },
      { level: 4, label: '___ board', items: ['Dart', 'Chess', 'Skate', 'Surf'] }
    ],
    decoy: { tile: 'Burgundy', also: 'French wine regions' }
  },
  {
    groups: [
      { level: 1, label: 'Pasta shapes', items: ['Penne', 'Fusilli', 'Rigatoni', 'Farfalle'] },
      { level: 2, label: 'Things with necks', items: ['Bottle', 'Guitar', 'Giraffe', 'Sweater'] },
      { level: 3, label: 'Australian marsupials', items: ['Wombat', 'Quokka', 'Bilby', 'Numbat'] },
      { level: 4, label: 'Dead ___', items: ['End', 'Weight', 'Ringer', 'Lock'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Card games', items: ['Poker', 'Bridge', 'Snap', 'Euchre'] },
      { level: 2, label: 'Parts of a river', items: ['Mouth', 'Delta', 'Bank', 'Basin'] },
      { level: 3, label: 'James Bond films', items: ['Skyfall', 'Spectre', 'GoldenEye', 'Moonraker'] },
      { level: 4, label: 'Words before "cake"', items: ['Cheese', 'Sponge', 'Cup', 'Pan'] }
    ],
    decoy: { tile: 'Bridge', also: 'Structures over water' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for tired', items: ['Weary', 'Spent', 'Drained', 'Beat'] },
      { level: 2, label: 'Types of drum', items: ['Snare', 'Bongo', 'Conga', 'Kettle'] },
      { level: 3, label: 'Things that whistle', items: ['Train', 'Referee', 'Wind', 'Teapot'] },
      { level: 4, label: '___ house', items: ['Green', 'Light', 'Opera', 'Ware'] }
    ],
    decoy: { tile: 'Kettle', also: 'Things that whistle' }
  },
  {
    groups: [
      { level: 1, label: 'Kinds of bear', items: ['Grizzly', 'Polar', 'Kodiak', 'Sun'] },
      { level: 2, label: 'British newspapers', items: ['Guardian', 'Observer', 'Telegraph', 'Mirror'] },
      { level: 3, label: 'Planets', items: ['Venus', 'Saturn', 'Uranus', 'Neptune'] },
      { level: 4, label: '___ stone', items: ['Mile', 'Cobble', 'Key', 'Touch'] }
    ],
    decoy: { tile: 'Sun', also: 'British newspapers' }
  },
  {
    groups: [
      { level: 1, label: 'Australian slang for great', items: ['Ripper', 'Bonzer', 'Unreal', 'Mint'] },
      { level: 2, label: 'Culinary herbs', items: ['Basil', 'Thyme', 'Sage', 'Dill'] },
      { level: 3, label: 'Famous ships', items: ['Endeavour', 'Beagle', 'Bounty', 'Mayflower'] },
      { level: 4, label: 'Gold ___', items: ['Rush', 'Coast', 'Mine', 'Fish'] }
    ],
    decoy: { tile: 'Mint', also: 'Culinary herbs' }
  },
  {
    groups: [
      { level: 1, label: 'Ways to walk', items: ['Stroll', 'Stride', 'Saunter', 'Amble'] },
      { level: 2, label: 'Things that have keys', items: ['Piano', 'Map', 'Keyboard', 'Padlock'] },
      { level: 3, label: 'Shakespeare plays', items: ['Hamlet', 'Othello', 'Tempest', 'Macbeth'] },
      { level: 4, label: 'Double ___', items: ['Agent', 'Take', 'Cross', 'Dutch'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Stone fruits', items: ['Peach', 'Plum', 'Apricot', 'Nectarine'] },
      { level: 2, label: 'Cluedo suspects', items: ['Mustard', 'Peacock', 'Green', 'White'] },
      { level: 3, label: 'Things with rings', items: ['Onion', 'Tree', 'Circus', 'Phone'] },
      { level: 4, label: '___ line', items: ['Punch', 'Dead', 'Coast', 'Finish'] }
    ],
    decoy: { tile: 'Plum', also: 'Cluedo suspects' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for stubborn', items: ['Obstinate', 'Dogged', 'Pigheaded', 'Mulish'] },
      { level: 2, label: 'Australian rivers', items: ['Murray', 'Yarra', 'Swan', 'Torrens'] },
      { level: 3, label: 'AFL clubs', items: ['Carlton', 'Essendon', 'Geelong', 'Hawthorn'] },
      { level: 4, label: 'Starting with an animal', items: ['Catwalk', 'Dogma', 'Cowboy', 'Foxtrot'] }
    ],
    decoy: { tile: 'Swan', also: 'AFL clubs (Sydney Swans)' }
  },
  {
    groups: [
      { level: 1, label: 'Breakfast spreads', items: ['Vegemite', 'Marmalade', 'Honey', 'Tahini'] },
      { level: 2, label: 'Things you can strike', items: ['Match', 'Pose', 'Deal', 'Chord'] },
      { level: 3, label: 'Greek gods', items: ['Apollo', 'Hermes', 'Athena', 'Artemis'] },
      { level: 4, label: '___ work', items: ['Clock', 'Frame', 'Patch', 'Net'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Types of hat', items: ['Fedora', 'Beret', 'Beanie', 'Akubra'] },
      { level: 2, label: 'US states', items: ['Maine', 'Utah', 'Idaho', 'Nevada'] },
      { level: 3, label: 'Things with hands', items: ['Clock', 'Poker', 'Deck', 'Farm'] },
      { level: 4, label: '___ light', items: ['Spot', 'Flash', 'Moon', 'Traffic'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Citrus fruits', items: ['Lemon', 'Lime', 'Pomelo', 'Yuzu'] },
      { level: 2, label: 'Car brands', items: ['Holden', 'Ford', 'Volvo', 'Mazda'] },
      { level: 3, label: 'Palindromes', items: ['Kayak', 'Radar', 'Civic', 'Level'] },
      { level: 4, label: 'Red ___', items: ['Herring', 'Tape', 'Carpet', 'Bull'] }
    ],
    decoy: { tile: 'Civic', also: 'Car models' }
  },
  {
    groups: [
      { level: 1, label: 'Types of cheese', items: ['Brie', 'Cheddar', 'Gouda', 'Gruyere'] },
      { level: 2, label: 'Dutch cities', items: ['Utrecht', 'Delft', 'Leiden', 'Haarlem'] },
      { level: 3, label: 'Things that fold', items: ['Origami', 'Napkin', 'Chair', 'Poker'] },
      { level: 4, label: '___ box', items: ['Juke', 'Soap', 'Chatter', 'Shadow'] }
    ],
    decoy: { tile: 'Gouda', also: 'Dutch cities' }
  },
  {
    groups: [
      { level: 1, label: 'Kitchen verbs', items: ['Whisk', 'Simmer', 'Braise', 'Saute'] },
      { level: 2, label: 'Classic cocktails', items: ['Negroni', 'Mojito', 'Gimlet', 'Daiquiri'] },
      { level: 3, label: 'Australian birds', items: ['Magpie', 'Galah', 'Rosella', 'Kookaburra'] },
      { level: 4, label: 'Starting with a body part', items: ['Armadillo', 'Chinatown', 'Liverpool', 'Backgammon'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Gemstones', items: ['Ruby', 'Emerald', 'Topaz', 'Opal'] },
      { level: 2, label: 'Programming languages', items: ['Python', 'Rust', 'Swift', 'Kotlin'] },
      { level: 3, label: 'Kinds of snake', items: ['Cobra', 'Viper', 'Mamba', 'Taipan'] },
      { level: 4, label: '___ master', items: ['Quiz', 'Head', 'Post', 'Toast'] }
    ],
    decoy: { tile: 'Ruby', also: 'Programming languages' }
  },
  {
    groups: [
      { level: 1, label: 'Board games', items: ['Scrabble', 'Risk', 'Catan', 'Boggle'] },
      { level: 2, label: 'Things with blades', items: ['Skate', 'Fan', 'Grass', 'Razor'] },
      { level: 3, label: 'Sydney beaches', items: ['Bondi', 'Manly', 'Coogee', 'Bronte'] },
      { level: 4, label: 'Famous literary sisters', items: ['Austen', 'Alcott', 'Mitford', 'Gabor'] }
    ],
    decoy: { tile: 'Bronte', also: 'Famous literary sisters' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for fast', items: ['Brisk', 'Fleet', 'Rapid', 'Nimble'] },
      { level: 2, label: 'Collective nouns for birds', items: ['Murder', 'Flock', 'Gaggle', 'Parliament'] },
      { level: 3, label: 'Things in Canberra', items: ['Lodge', 'Mint', 'War Memorial', 'Questacon'] },
      { level: 4, label: 'Cold ___', items: ['Turkey', 'Shoulder', 'Feet', 'Case'] }
    ],
    decoy: { tile: 'Parliament', also: 'Things in Canberra' }
  },
  {
    groups: [
      { level: 1, label: 'Types of bread', items: ['Brioche', 'Focaccia', 'Sourdough', 'Ciabatta'] },
      { level: 2, label: 'Parts of a book', items: ['Spine', 'Jacket', 'Index', 'Preface'] },
      { level: 3, label: 'NRL clubs', items: ['Broncos', 'Storm', 'Panthers', 'Roosters'] },
      { level: 4, label: '___ drop', items: ['Rain', 'Name', 'Jaw', 'Gum'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Weather words', items: ['Drizzle', 'Squall', 'Gale', 'Sleet'] },
      { level: 2, label: 'Types of knot', items: ['Bowline', 'Clove', 'Reef', 'Granny'] },
      { level: 3, label: 'Things in a casino', items: ['Roulette', 'Craps', 'Baccarat', 'Keno'] },
      { level: 4, label: 'Hot ___', items: ['Potato', 'Dog', 'Shot', 'Tub'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Parts of a bicycle', items: ['Pedal', 'Saddle', 'Spoke', 'Chain'] },
      { level: 2, label: 'Synonyms for talk', items: ['Chat', 'Natter', 'Yarn', 'Gab'] },
      { level: 3, label: 'Things knitted or woven', items: ['Wool', 'Fleece', 'Tweed', 'Cotton'] },
      { level: 4, label: '___ shot', items: ['Mug', 'Snap', 'Long', 'Moon'] }
    ],
    decoy: { tile: 'Yarn', also: 'Things knitted or woven' }
  },
  {
    groups: [
      { level: 1, label: 'Olympic track events', items: ['Hurdles', 'Relay', 'Steeple', 'Sprint'] },
      { level: 2, label: 'Things that bounce', items: ['Cheque', 'Email', 'Ball', 'Echo'] },
      { level: 3, label: 'Australian wine regions', items: ['Barossa', 'Hunter', 'Clare', 'Rutherglen'] },
      { level: 4, label: 'Blue ___', items: ['Chip', 'Moon', 'Print', 'Bottle'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Spices', items: ['Cumin', 'Cardamom', 'Saffron', 'Turmeric'] },
      { level: 2, label: 'Things with heads', items: ['Lettuce', 'Nail', 'Coin', 'Beer'] },
      { level: 3, label: 'Beatles albums', items: ['Revolver', 'Help', 'Rubber Soul', 'Abbey Road'] },
      { level: 4, label: '___ break', items: ['Jail', 'Heart', 'Fast', 'Spring'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Types of dance', items: ['Tango', 'Salsa', 'Waltz', 'Rumba'] },
      { level: 2, label: 'NATO phonetic alphabet', items: ['Alpha', 'Bravo', 'Delta', 'Zulu'] },
      { level: 3, label: 'Dips and sauces', items: ['Hummus', 'Pesto', 'Aioli', 'Tzatziki'] },
      { level: 4, label: '___ card', items: ['Wild', 'Trump', 'Credit', 'Score'] }
    ],
    decoy: { tile: 'Tango', also: 'NATO phonetic alphabet' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for small', items: ['Petite', 'Wee', 'Minute', 'Compact'] },
      { level: 2, label: 'Units of time', items: ['Second', 'Fortnight', 'Decade', 'Epoch'] },
      { level: 3, label: 'Australian islands', items: ['Rottnest', 'Kangaroo', 'Bruny', 'Tiwi'] },
      { level: 4, label: 'Sweet ___', items: ['Tooth', 'Spot', 'Pea', 'Talk'] }
    ],
    decoy: { tile: 'Minute', also: 'Units of time' }
  },
  {
    groups: [
      { level: 1, label: 'Musical tempos', items: ['Allegro', 'Adagio', 'Presto', 'Largo'] },
      { level: 2, label: 'Things with eyes', items: ['Needle', 'Potato', 'Storm', 'Peacock'] },
      { level: 3, label: 'Classic Aussie TV shows', items: ['Bluey', 'Neighbours', 'Kath & Kim', 'Utopia'] },
      { level: 4, label: '___ point', items: ['Bullet', 'Check', 'Flash', 'Boiling'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Things in a pencil case', items: ['Ruler', 'Eraser', 'Sharpener', 'Compass'] },
      { level: 2, label: 'Words for a monarch', items: ['Crown', 'Sovereign', 'Regent', 'Emperor'] },
      { level: 3, label: 'Navigation tools', items: ['Sextant', 'Astrolabe', 'Chart', 'Chronometer'] },
      { level: 4, label: 'Silver ___', items: ['Lining', 'Screen', 'Tongue', 'Spoon'] }
    ],
    decoy: { tile: 'Ruler', also: 'Words for a monarch' }
  },
  {
    groups: [
      { level: 1, label: 'Nuts', items: ['Almond', 'Walnut', 'Cashew', 'Macadamia'] },
      { level: 2, label: 'Shades of brown', items: ['Chestnut', 'Hazel', 'Umber', 'Ochre'] },
      { level: 3, label: 'Melbourne landmarks', items: ['Flinders', 'Shrine', 'Luna Park', 'Eureka'] },
      { level: 4, label: '___ lock', items: ['Grid', 'Head', 'Pad', 'Sher'] }
    ],
    decoy: { tile: 'Chestnut', also: 'Nuts' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for angry', items: ['Livid', 'Furious', 'Irate', 'Cross'] },
      { level: 2, label: 'Words for a path', items: ['Trail', 'Track', 'Lane', 'Alley'] },
      { level: 3, label: 'Things in bowling', items: ['Pin', 'Gutter', 'Spare', 'Turkey'] },
      { level: 4, label: 'High ___', items: ['Noon', 'Tide', 'Horse', 'Chair'] }
    ],
    decoy: { tile: 'Lane', also: 'Things in bowling' }
  },
  {
    groups: [
      { level: 1, label: 'Farm animals', items: ['Pig', 'Goat', 'Sheep', 'Donkey'] },
      { level: 2, label: 'Things that are cracked', items: ['Joke', 'Code', 'Whip', 'Safe'] },
      { level: 3, label: 'Elements on the periodic table', items: ['Argon', 'Neon', 'Boron', 'Xenon'] },
      { level: 4, label: 'Wild ___', items: ['Goose', 'West', 'Flower', 'Fire'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Types of soup', items: ['Bisque', 'Chowder', 'Ramen', 'Gazpacho'] },
      { level: 2, label: 'Parts of a car', items: ['Bonnet', 'Boot', 'Bumper', 'Clutch'] },
      { level: 3, label: 'Women\'s accessories', items: ['Brooch', 'Scarf', 'Bangle', 'Tiara'] },
      { level: 4, label: '___ watch', items: ['Bay', 'Night', 'Pocket', 'Stop'] }
    ],
    decoy: { tile: 'Clutch', also: 'Women\'s accessories' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for funny', items: ['Droll', 'Witty', 'Dry', 'Comic'] },
      { level: 2, label: 'Wine descriptors', items: ['Crisp', 'Tannic', 'Oaky', 'Fruity'] },
      { level: 3, label: 'Famous detectives', items: ['Poirot', 'Marple', 'Columbo', 'Morse'] },
      { level: 4, label: '___ code', items: ['Area', 'Dress', 'Zip', 'Cheat'] }
    ],
    decoy: { tile: 'Morse', also: '___ code' }
  },
  {
    groups: [
      { level: 1, label: 'Tropical fruits', items: ['Mango', 'Papaya', 'Guava', 'Lychee'] },
      { level: 2, label: 'Things with shells', items: ['Turtle', 'Taco', 'Walnut', 'Clam'] },
      { level: 3, label: 'Famous bridges', items: ['Rialto', 'Tower', 'Brooklyn', 'Story'] },
      { level: 4, label: 'Green ___', items: ['Thumb', 'Room', 'Light', 'Peace'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Types of fabric', items: ['Denim', 'Linen', 'Velvet', 'Satin'] },
      { level: 2, label: 'French cities', items: ['Lyon', 'Nice', 'Nimes', 'Lille'] },
      { level: 3, label: 'Things in a courtroom', items: ['Gavel', 'Bench', 'Docket', 'Jury'] },
      { level: 4, label: '___ club', items: ['Book', 'Fight', 'Golf', 'Glee'] }
    ],
    decoy: { tile: 'Nice', also: 'Pleasant adjectives' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for honest', items: ['Candid', 'Frank', 'Blunt', 'Direct'] },
      { level: 2, label: 'European currencies (past)', items: ['Lira', 'Peseta', 'Drachma', 'Guilder'] },
      { level: 3, label: 'Sausage varieties', items: ['Chorizo', 'Salami', 'Kransky', 'Bratwurst'] },
      { level: 4, label: '___ room', items: ['Board', 'Elbow', 'Locker', 'Mushroom'] }
    ],
    decoy: { tile: 'Frank', also: 'Sausage varieties' }
  },
  {
    groups: [
      { level: 1, label: 'Dogs', items: ['Beagle', 'Kelpie', 'Poodle', 'Boxer'] },
      { level: 2, label: 'Men\'s underwear styles', items: ['Briefs', 'Trunks', 'Jocks', 'Y-fronts'] },
      { level: 3, label: 'Parts of a tree', items: ['Bark', 'Bough', 'Canopy', 'Root'] },
      { level: 4, label: 'Blind ___', items: ['Date', 'Spot', 'Faith', 'Alley'] }
    ],
    decoy: { tile: 'Boxer', also: 'Men\'s underwear styles' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for lucky', items: ['Fortunate', 'Blessed', 'Charmed', 'Jammy'] },
      { level: 2, label: 'Things in a bakery', items: ['Croissant', 'Scone', 'Danish', 'Eclair'] },
      { level: 3, label: 'European languages', items: ['Czech', 'Polish', 'Basque', 'Maltese'] },
      { level: 4, label: '___ star', items: ['North', 'Rock', 'Pop', 'Shooting'] }
    ],
    decoy: { tile: 'Danish', also: 'European languages' }
  },
  {
    groups: [
      { level: 1, label: 'Things that spin', items: ['Top', 'Turbine', 'Dreidel', 'Roulette'] },
      { level: 2, label: 'Tennis scoring terms', items: ['Love', 'Deuce', 'Fault', 'Ace'] },
      { level: 3, label: 'Playing card values', items: ['Jack', 'Queen', 'King', 'Ten'] },
      { level: 4, label: 'Free ___', items: ['Fall', 'Will', 'Range', 'Solo'] }
    ],
    decoy: { tile: 'Ace', also: 'Playing card values' }
  },
  {
    groups: [
      { level: 1, label: 'Root vegetables', items: ['Turnip', 'Parsnip', 'Radish', 'Beetroot'] },
      { level: 2, label: 'Synonyms for beat (in sport)', items: ['Rout', 'Thrash', 'Pip', 'Edge'] },
      { level: 3, label: 'Dickens characters', items: ['Scrooge', 'Twist', 'Fagin', 'Copperfield'] },
      { level: 4, label: '___ book', items: ['Scrap', 'Face', 'Play', 'Match'] }
    ],
    decoy: { tile: 'Pip', also: 'Dickens characters' }
  },
  {
    groups: [
      { level: 1, label: 'Types of cloud', items: ['Cirrus', 'Stratus', 'Cumulus', 'Nimbus'] },
      { level: 2, label: 'Harry Potter broomsticks', items: ['Firebolt', 'Comet', 'Cleansweep', 'Shooting Star'] },
      { level: 3, label: 'Things in space', items: ['Quasar', 'Nebula', 'Pulsar', 'Asteroid'] },
      { level: 4, label: 'Hard ___', items: ['Copy', 'Drive', 'Hat', 'Sell'] }
    ],
    decoy: { tile: 'Comet', also: 'Things in space' }
  },
  {
    groups: [
      { level: 1, label: 'Things you wear on your feet', items: ['Thong', 'Clog', 'Loafer', 'Brogue'] },
      { level: 2, label: 'Synonyms for block', items: ['Jam', 'Choke', 'Plug', 'Dam'] },
      { level: 3, label: 'Australian bands', items: ['INXS', 'Powderfinger', 'Silverchair', 'Jet'] },
      { level: 4, label: '___ lag', items: ['Time', 'Heat', 'Culture', 'Phase'] }
    ],
    decoy: { tile: 'Jet', also: '___ lag' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for noisy', items: ['Rowdy', 'Loud', 'Boisterous', 'Raucous'] },
      { level: 2, label: 'Things with tails', items: ['Comet', 'Coat', 'Kite', 'Coin'] },
      { level: 3, label: 'New Zealand places', items: ['Rotorua', 'Dunedin', 'Napier', 'Taupo'] },
      { level: 4, label: 'Drop the first letter for an animal', items: ['Pant', 'Brat', 'Cowl', 'Gape'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Ice cream flavours', items: ['Vanilla', 'Pistachio', 'Praline', 'Rum Raisin'] },
      { level: 2, label: 'Synonyms for plain', items: ['Stark', 'Bare', 'Simple', 'Modest'] },
      { level: 3, label: 'Marvel superheroes', items: ['Thor', 'Vision', 'Storm', 'Blade'] },
      { level: 4, label: '___ side', items: ['Blind', 'Flip', 'Bright', 'Dark'] }
    ],
    decoy: { tile: 'Stark', also: 'Marvel characters (Tony Stark)' }
  },
  {
    groups: [
      { level: 1, label: 'Types of boat', items: ['Skiff', 'Dinghy', 'Catamaran', 'Sloop'] },
      { level: 2, label: 'Things with spines', items: ['Cactus', 'Echidna', 'Book', 'Sea Urchin'] },
      { level: 3, label: 'Zodiac signs', items: ['Aries', 'Taurus', 'Libra', 'Pisces'] },
      { level: 4, label: 'Short ___', items: ['Cut', 'Circuit', 'Bread', 'List'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for steal', items: ['Pilfer', 'Pinch', 'Swipe', 'Nick'] },
      { level: 2, label: 'Australian cricketers (first names)', items: ['Shane', 'Ricky', 'Glenn', 'Adam'] },
      { level: 3, label: 'Units of cooking measure', items: ['Dash', 'Sprig', 'Cup', 'Tablespoon'] },
      { level: 4, label: '___ time', items: ['Prime', 'Rag', 'Half', 'Bed'] }
    ],
    decoy: { tile: 'Pinch', also: 'Units of cooking measure' }
  },
  {
    groups: [
      { level: 1, label: 'Parts of a flower', items: ['Petal', 'Stamen', 'Stem', 'Sepal'] },
      { level: 2, label: 'Things that run', items: ['Nose', 'Tap', 'Stocking', 'Engine'] },
      { level: 3, label: 'Famous painters', items: ['Monet', 'Klimt', 'Goya', 'Dali'] },
      { level: 4, label: 'Open ___', items: ['Sesame', 'Mic', 'Source', 'Secret'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for confuse', items: ['Baffle', 'Perplex', 'Stump', 'Muddle'] },
      { level: 2, label: 'Things in cricket', items: ['Crease', 'Bails', 'Wicket', 'Over'] },
      { level: 3, label: 'Types of tea', items: ['Oolong', 'Matcha', 'Darjeeling', 'Rooibos'] },
      { level: 4, label: '___ bank', items: ['Piggy', 'Blood', 'Memory', 'Food'] }
    ],
    decoy: { tile: 'Stump', also: 'Things in cricket' }
  },
  {
    groups: [
      { level: 1, label: 'Things in a bathroom', items: ['Flannel', 'Loofah', 'Towel', 'Razor'] },
      { level: 2, label: 'Types of shirt', items: ['Polo', 'Henley', 'Tunic', 'Singlet'] },
      { level: 3, label: 'Water sports', items: ['Rowing', 'Diving', 'Sailing', 'Surfing'] },
      { level: 4, label: 'Iron ___', items: ['Maiden', 'Curtain', 'Man', 'Lung'] }
    ],
    decoy: { tile: 'Polo', also: 'Water sports (water polo)' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for stingy', items: ['Tight', 'Mean', 'Frugal', 'Miserly'] },
      { level: 2, label: 'Statistics terms', items: ['Median', 'Mode', 'Range', 'Variance'] },
      { level: 3, label: 'Australian deserts', items: ['Simpson', 'Gibson', 'Tanami', 'Strzelecki'] },
      { level: 4, label: '___ field', items: ['Mine', 'Corn', 'Force', 'Left'] }
    ],
    decoy: { tile: 'Mean', also: 'Statistics terms' }
  },
  {
    groups: [
      { level: 1, label: 'Types of pie', items: ['Shepherd\'s', 'Pecan', 'Banoffee', 'Key Lime'] },
      { level: 2, label: 'Things with wings', items: ['Angel', 'Hospital', 'Stage', 'Bat'] },
      { level: 3, label: 'British sitcoms', items: ['Peep Show', 'Blackadder', 'Fleabag', 'Spaced'] },
      { level: 4, label: 'Fast ___', items: ['Track', 'Lane', 'Food', 'Forward'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for brag', items: ['Boast', 'Crow', 'Gloating', 'Skite'] },
      { level: 2, label: 'Black birds', items: ['Raven', 'Jackdaw', 'Rook', 'Starling'] },
      { level: 3, label: 'Classic board game tokens', items: ['Thimble', 'Boot', 'Top Hat', 'Iron'] },
      { level: 4, label: '___ glass', items: ['Hour', 'Spy', 'Wine', 'Stained'] }
    ],
    decoy: { tile: 'Crow', also: 'Black birds' }
  },
  {
    groups: [
      { level: 1, label: 'Things that melt', items: ['Butter', 'Wax', 'Glacier', 'Solder'] },
      { level: 2, label: 'Brass instruments', items: ['Trumpet', 'Tuba', 'Cornet', 'Trombone'] },
      { level: 3, label: 'Italian desserts', items: ['Tiramisu', 'Cannoli', 'Gelato', 'Panna Cotta'] },
      { level: 4, label: 'First ___', items: ['Aid', 'Class', 'Lady', 'Impression'] }
    ],
    decoy: { tile: 'Cornet', also: 'Ice cream cones (Cornetto)' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for thin', items: ['Slender', 'Gaunt', 'Lean', 'Slight'] },
      { level: 2, label: 'Ways to tilt', items: ['List', 'Slant', 'Cant', 'Tip'] },
      { level: 3, label: 'Things in a restaurant', items: ['Menu', 'Bill', 'Napkin', 'Waiter'] },
      { level: 4, label: '___ hand', items: ['Second', 'Stage', 'Farm', 'Upper'] }
    ],
    decoy: { tile: 'Lean', also: 'Ways to tilt' }
  },
  {
    groups: [
      { level: 1, label: 'Classic Aussie chocolates & lollies', items: ['Tiny Teddy', 'Caramello Koala', 'Freddo', 'Fantale'] },
      { level: 2, label: 'Things with springs', items: ['Mattress', 'Trampoline', 'Pen', 'Mousetrap'] },
      { level: 3, label: 'World straits', items: ['Bass', 'Cook', 'Bering', 'Hormuz'] },
      { level: 4, label: 'Full ___', items: ['Circle', 'Monty', 'House', 'Stop'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for old-fashioned', items: ['Quaint', 'Dated', 'Retro', 'Passé'] },
      { level: 2, label: 'Kinds of shark', items: ['Mako', 'Thresher', 'Tiger', 'Nurse'] },
      { level: 3, label: 'Hospital staff', items: ['Surgeon', 'Orderly', 'Midwife', 'Intern'] },
      { level: 4, label: '___ water', items: ['Back', 'Still', 'Rose', 'Tonic'] }
    ],
    decoy: { tile: 'Nurse', also: 'Hospital staff' }
  },
  {
    groups: [
      { level: 1, label: 'Things with buttons', items: ['Lift', 'Shirt', 'Remote', 'Mouse'] },
      { level: 2, label: 'Words for a group of animals', items: ['Pod', 'Pride', 'Herd', 'Shoal'] },
      { level: 3, label: 'Seven deadly sins', items: ['Envy', 'Sloth', 'Wrath', 'Greed'] },
      { level: 4, label: 'Homophones of letters', items: ['Bee', 'Sea', 'Tea', 'Pea'] }
    ],
    decoy: { tile: 'Pride', also: 'Seven deadly sins' }
  }
];
