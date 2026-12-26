// Handcrafted NYT Connections / Only Connect style Four by Four boards (61-120).
// Every board has 16 crisp 1-2 word tiles, strict Yellow -> Green -> Blue -> Purple
// progression (levels 1-4), and intentional cross-group red herrings where noted.

export const CURATED_FBF_B = [
  {
    groups: [
      { level: 1, label: 'Types of pastry', items: ['Puff', 'Filo', 'Choux', 'Shortcrust'] },
      { level: 2, label: 'Things that puff up', items: ['Souffle', 'Balloon', 'Pufferfish', 'Popcorn'] },
      { level: 3, label: 'Australian tennis champions', items: ['Laver', 'Goolagong', 'Hewitt', 'Barty'] },
      { level: 4, label: '___ mill', items: ['Wind', 'Pepper', 'Rumour', 'Tread'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for shy', items: ['Coy', 'Bashful', 'Timid', 'Meek'] },
      { level: 2, label: 'Ornamental pond fish', items: ['Goldfish', 'Koi', 'Shubunkin', 'Orfe'] },
      { level: 3, label: 'Japanese martial arts', items: ['Judo', 'Kendo', 'Aikido', 'Karate'] },
      { level: 4, label: '___ jack', items: ['Lumber', 'Flap', 'Skip', 'Union'] }
    ],
    decoy: { tile: 'Coy', also: 'Homophone of Koi' }
  },
  {
    groups: [
      { level: 1, label: 'Things in a gym', items: ['Kettlebell', 'Barbell', 'Rower', 'Bench'] },
      { level: 2, label: 'Parts of a watch', items: ['Bezel', 'Crown', 'Dial', 'Strap'] },
      { level: 3, label: 'Famous castles', items: ['Windsor', 'Edinburgh', 'Alhambra', 'Neuschwanstein'] },
      { level: 4, label: '___ king', items: ['Burger', 'Lion', 'Sea', 'Vi'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for messy', items: ['Scruffy', 'Untidy', 'Shabby', 'Sloppy'] },
      { level: 2, label: 'Things that can be drawn', items: ['Curtain', 'Bath', 'Blank', 'Straw'] },
      { level: 3, label: 'Tarot major arcana', items: ['Hermit', 'Chariot', 'Tower', 'Fool'] },
      { level: 4, label: 'White ___', items: ['Elephant', 'Noise', 'Lie', 'Collar'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Types of bean', items: ['Kidney', 'Cannellini', 'Pinto', 'Borlotti'] },
      { level: 2, label: 'Human organs', items: ['Liver', 'Spleen', 'Pancreas', 'Heart'] },
      { level: 3, label: 'Horse coat colours', items: ['Bay', 'Roan', 'Palomino', 'Dapple'] },
      { level: 4, label: '___ queen', items: ['Drama', 'Beauty', 'Dairy', 'Prom'] }
    ],
    decoy: { tile: 'Kidney', also: 'Human organs' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for big', items: ['Vast', 'Huge', 'Jumbo', 'Immense'] },
      { level: 2, label: 'Types of jet or plane', items: ['Glider', 'Biplane', 'Concorde', 'Cessna'] },
      { level: 3, label: 'Australian national parks', items: ['Kakadu', 'Uluru', 'Daintree', 'Cradle Mountain'] },
      { level: 4, label: '___ head', items: ['Figure', 'Block', 'Arrow', 'Fountain'] }
    ],
    decoy: { tile: 'Jumbo', also: 'Types of jet (jumbo jet)' }
  },
  {
    groups: [
      { level: 1, label: 'Green vegetables', items: ['Spinach', 'Broccoli', 'Kale', 'Celery'] },
      { level: 2, label: 'Things that are tossed', items: ['Salad', 'Coin', 'Cabers', 'Pancake'] },
      { level: 3, label: 'Scottish Highland games', items: ['Hammer', 'Tug of War', 'Sheaf', 'Stone Put'] },
      { level: 4, label: '___ way', items: ['Milky', 'Broad', 'High', 'Sub'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for calm', items: ['Serene', 'Placid', 'Tranquil', 'Still'] },
      { level: 2, label: 'Things in a distillery', items: ['Mash', 'Cask', 'Copper', 'Barley'] },
      { level: 3, label: 'World oceans and seas', items: ['Tasman', 'Baltic', 'Coral', 'Adriatic'] },
      { level: 4, label: '___ fire', items: ['Bon', 'Back', 'Cross', 'Spit'] }
    ],
    decoy: { tile: 'Still', also: 'Things in a distillery' }
  },
  {
    groups: [
      { level: 1, label: 'Types of berry', items: ['Mulberry', 'Boysenberry', 'Currant', 'Gooseberry'] },
      { level: 2, label: 'Things with currents', items: ['River', 'Circuit', 'Ocean', 'Battery'] },
      { level: 3, label: 'Classic Pixar films', items: ['Up', 'Coco', 'Brave', 'Soul'] },
      { level: 4, label: '___ back', items: ['Flash', 'Come', 'Quarter', 'Paper'] }
    ],
    decoy: { tile: 'Currant', also: 'Homophone of current' }
  },
  {
    groups: [
      { level: 1, label: 'Things in a wallet', items: ['Receipt', 'Licence', 'Note', 'Voucher'] },
      { level: 2, label: 'Musical symbols', items: ['Clef', 'Sharp', 'Flat', 'Rest'] },
      { level: 3, label: 'Words for an apartment', items: ['Unit', 'Studio', 'Loft', 'Duplex'] },
      { level: 4, label: '___ chair', items: ['Arm', 'Deck', 'Electric', 'Wheel'] }
    ],
    decoy: { tile: 'Flat', also: 'Words for an apartment' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for brave', items: ['Bold', 'Plucky', 'Valiant', 'Gutsy'] },
      { level: 2, label: 'Font styles', items: ['Italic', 'Serif', 'Script', 'Roman'] },
      { level: 3, label: 'Ancient empires', items: ['Persian', 'Ottoman', 'Incan', 'Mayan'] },
      { level: 4, label: '___ shell', items: ['Egg', 'Bomb', 'Nut', 'Clam'] }
    ],
    decoy: { tile: 'Bold', also: 'Font styles' }
  },
  {
    groups: [
      { level: 1, label: 'Types of mushroom', items: ['Shiitake', 'Porcini', 'Enoki', 'Morel'] },
      { level: 2, label: 'Things with caps', items: ['Tube', 'Knee', 'Salary', 'Mushroom'] },
      { level: 3, label: 'Famous volcanoes', items: ['Etna', 'Vesuvius', 'Fuji', 'Krakatoa'] },
      { level: 4, label: '___ band', items: ['Rubber', 'Broad', 'Head', 'Boy'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for trick', items: ['Ruse', 'Ploy', 'Stunt', 'Hoax'] },
      { level: 2, label: 'Things in magic shows', items: ['Wand', 'Rabbit', 'Dove', 'Tophat'] },
      { level: 3, label: 'Soap brands', items: ['Palmolive', 'Lux', 'Imperial', 'Pears'] },
      { level: 4, label: '___ key', items: ['Don', 'Mon', 'Tur', 'Whis'] }
    ],
    decoy: { tile: 'Dove', also: 'Soap brands' }
  },
  {
    groups: [
      { level: 1, label: 'Parts of a ship', items: ['Stern', 'Bow', 'Keel', 'Hull'] },
      { level: 2, label: 'Synonyms for strict', items: ['Severe', 'Rigid', 'Harsh', 'Firm'] },
      { level: 3, label: 'Archery terms', items: ['Quiver', 'Arrow', 'Bullseye', 'Fletching'] },
      { level: 4, label: '___ man', items: ['Bat', 'Snow', 'Post', 'Stunt'] }
    ],
    decoy: { tile: 'Stern', also: 'Synonyms for strict' }
  },
  {
    groups: [
      { level: 1, label: 'Types of tree', items: ['Birch', 'Cedar', 'Willow', 'Wattle'] },
      { level: 2, label: 'Australian native flowers', items: ['Waratah', 'Banksia', 'Grevillea', 'Bottlebrush'] },
      { level: 3, label: 'Things that weep', items: ['Eye', 'Wound', 'Cheese', 'Tap'] },
      { level: 4, label: '___ dog', items: ['Watch', 'Under', 'Sheep', 'Lap'] }
    ],
    decoy: { tile: 'Wattle', also: 'Australian native flowers' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for sad', items: ['Glum', 'Downcast', 'Blue', 'Forlorn'] },
      { level: 2, label: 'Music genres', items: ['Jazz', 'Funk', 'Reggae', 'Ska'] },
      { level: 3, label: 'Famous lakes', items: ['Como', 'Geneva', 'Eyre', 'Baikal'] },
      { level: 4, label: '___ cat', items: ['Copy', 'Wild', 'Alley', 'Pole'] }
    ],
    decoy: { tile: 'Blue', also: 'Music genres (Blues)' }
  },
  {
    groups: [
      { level: 1, label: 'Types of shoe', items: ['Sandal', 'Slipper', 'Sneaker', 'Moccasin'] },
      { level: 2, label: 'Things that squeak', items: ['Mouse', 'Hinge', 'Floorboard', 'Chalk'] },
      { level: 3, label: 'Classic arcade games', items: ['Pac-Man', 'Tetris', 'Galaga', 'Frogger'] },
      { level: 4, label: '___ bird', items: ['Jail', 'Early', 'Snow', 'Thunder'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for cold', items: ['Chilly', 'Crisp', 'Nippy', 'Brisk'] },
      { level: 2, label: 'Types of biscuit or snack', items: ['Pretzel', 'Cracker', 'Wafer', 'Waffle'] },
      { level: 3, label: 'Words for talking rubbish', items: ['Drivel', 'Bunk', 'Tripe', 'Baloney'] },
      { level: 4, label: '___ tree', items: ['Family', 'Palm', 'Shoe', 'Tea'] }
    ],
    decoy: { tile: 'Waffle', also: 'Words for talking rubbish' }
  },
  {
    groups: [
      { level: 1, label: 'Parts of the face', items: ['Brow', 'Cheek', 'Jaw', 'Temple'] },
      { level: 2, label: 'Places of worship', items: ['Mosque', 'Abbey', 'Shrine', 'Pagoda'] },
      { level: 3, label: 'Synonyms for nerve', items: ['Gall', 'Brass', 'Gumption', 'Pluck'] },
      { level: 4, label: '___ bear', items: ['Teddy', 'Care', 'Drop', 'Gummy'] }
    ],
    decoy: { tile: 'Temple', also: 'Places of worship' }
  },
  {
    groups: [
      { level: 1, label: 'Types of snake', items: ['Adder', 'Mamba', 'Python', 'Boa'] },
      { level: 2, label: 'Things worn around the neck', items: ['Collar', 'Lanyard', 'Choker', 'Cravat'] },
      { level: 3, label: 'Monty Python films', items: ['Holy Grail', 'Life of Brian', 'Meaning of Life', 'And Now'] },
      { level: 4, label: '___ moon', items: ['Honey', 'Harvest', 'Super', 'Crescent'] }
    ],
    decoy: { tile: 'Boa', also: 'Things worn around the neck' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for look', items: ['Peek', 'Glance', 'Gaze', 'Peer'] },
      { level: 2, label: 'Nobility titles', items: ['Duke', 'Earl', 'Baron', 'Viscount'] },
      { level: 3, label: 'Mountain terms', items: ['Ridge', 'Crest', 'Col', 'Summit'] },
      { level: 4, label: '___ sun', items: ['Midnight', 'Rising', 'Capri', 'Mock'] }
    ],
    decoy: { tile: 'Peer', also: 'Nobility titles' }
  },
  {
    groups: [
      { level: 1, label: 'Types of bean or legume', items: ['Lentil', 'Chickpea', 'Lupin', 'Soy'] },
      { level: 2, label: 'Asian sauces', items: ['Hoisin', 'Teriyaki', 'Ponzu', 'Oyster'] },
      { level: 3, label: 'Shellfish', items: ['Mussel', 'Scallop', 'Abalone', 'Prawn'] },
      { level: 4, label: 'Dark ___', items: ['Horse', 'Matter', 'Ages', 'Chocolate'] }
    ],
    decoy: { tile: 'Oyster', also: 'Shellfish' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for rich', items: ['Loaded', 'Flush', 'Minty', 'Affluent'] },
      { level: 2, label: 'Poker hands', items: ['Straight', 'Full House', 'Pair', 'Royal'] },
      { level: 3, label: 'Things in plumbing', items: ['Pipe', 'Valve', 'Trap', 'Cistern'] },
      { level: 4, label: 'Cross ___', items: ['Word', 'Walk', 'Country', 'Stitch'] }
    ],
    decoy: { tile: 'Flush', also: 'Poker hands' }
  },
  {
    groups: [
      { level: 1, label: 'Things in a sewing kit', items: ['Bobbin', 'Thimble', 'Pin', 'Thread'] },
      { level: 2, label: 'Online forum terms', items: ['Post', 'Reply', 'Mod', 'Sticky'] },
      { level: 3, label: 'Classic board games', items: ['Cluedo', 'Yahtzee', 'Othello', 'Checkers'] },
      { level: 4, label: 'Back ___', items: ['Stage', 'Pack', 'Bone', 'Bite'] }
    ],
    decoy: { tile: 'Thread', also: 'Online forum terms' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for strange', items: ['Odd', 'Eerie', 'Bizarre', 'Rum'] },
      { level: 2, label: 'Spirits in a bar', items: ['Gin', 'Vodka', 'Tequila', 'Brandy'] },
      { level: 3, label: 'Card game names', items: ['Rummy', 'Canasta', 'Whist', 'Cribbage'] },
      { level: 4, label: 'Out ___', items: ['Law', 'Back', 'Cast', 'Look'] }
    ],
    decoy: { tile: 'Rum', also: 'Spirits in a bar' }
  },
  {
    groups: [
      { level: 1, label: 'Parts of a house', items: ['Eave', 'Gable', 'Verandah', 'Porch'] },
      { level: 2, label: 'Classic Hollywood stars', items: ['Bogart', 'Hepburn', 'Grant', 'Bacall'] },
      { level: 3, label: 'Funding terms', items: ['Loan', 'Bursary', 'Stipend', 'Endowment'] },
      { level: 4, label: 'Over ___', items: ['Coat', 'Board', 'Time', 'Dose'] }
    ],
    decoy: { tile: 'Gable', also: 'Classic Hollywood stars (Clark Gable)' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for leap', items: ['Bound', 'Vault', 'Spring', 'Hop'] },
      { level: 2, label: 'Seasons', items: ['Summer', 'Autumn', 'Winter', 'Monsoon'] },
      { level: 3, label: 'Beer ingredients', items: ['Malt', 'Yeast', 'Water', 'Wheat'] },
      { level: 4, label: 'Under ___', items: ['Cover', 'Tow', 'Ground', 'Wear'] }
    ],
    decoy: { tile: 'Spring', also: 'Seasons' }
  },
  {
    groups: [
      { level: 1, label: 'Types of monkey or ape', items: ['Baboon', 'Gibbon', 'Macaque', 'Mandrill'] },
      { level: 2, label: 'Tools in a workshop', items: ['Lathe', 'Plane', 'Vice', 'Drill'] },
      { level: 3, label: 'Things that fly', items: ['Glider', 'Drone', 'Zeppelin', 'Balloon'] },
      { level: 4, label: 'Grand ___', items: ['Slam', 'Piano', 'Canyon', 'Jury'] }
    ],
    decoy: { tile: 'Plane', also: 'Things that fly' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for eat fast', items: ['Bolt', 'Gulp', 'Scarf', 'Wolf'] },
      { level: 2, label: 'Winter clothing', items: ['Parka', 'Mitten', 'Cardigan', 'Shawl'] },
      { level: 3, label: 'Olympic sprinters', items: ['Lewis', 'Owens', 'Freeman', 'Johnson'] },
      { level: 4, label: 'Royal ___', items: ['Flush', 'Jelly', 'Mint', 'Commission'] }
    ],
    decoy: { tile: 'Bolt', also: 'Olympic sprinters (Usain Bolt)' }
  },
  {
    groups: [
      { level: 1, label: 'Types of apple', items: ['Pink Lady', 'Granny Smith', 'Fuji', 'Gala'] },
      { level: 2, label: 'Words for a big party', items: ['Bash', 'Soiree', 'Ball', 'Fiesta'] },
      { level: 3, label: 'Famous mountains', items: ['Kosciuszko', 'Kilimanjaro', 'Denali', 'Matterhorn'] },
      { level: 4, label: 'Super ___', items: ['Nova', 'Glue', 'Market', 'Bowl'] }
    ],
    decoy: { tile: 'Gala', also: 'Words for a big party' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for lazy', items: ['Idle', 'Slack', 'Indolent', 'Torpid'] },
      { level: 2, label: 'Workplace apps', items: ['Zoom', 'Teams', 'Notion', 'Trello'] },
      { level: 3, label: 'Camera terms', items: ['Aperture', 'Shutter', 'Bokeh', 'Focus'] },
      { level: 4, label: '___ fish', items: ['Star', 'Jelly', 'Sword', 'Clown'] }
    ],
    decoy: { tile: 'Slack', also: 'Workplace apps' }
  },
  {
    groups: [
      { level: 1, label: 'Australian sports grounds', items: ['MCG', 'Gabba', 'SCG', 'Optus'] },
      { level: 2, label: 'Australian telcos', items: ['Telstra', 'Vodafone', 'Belong', 'Amaysim'] },
      { level: 3, label: 'Things in a pub', items: ['Schooner', 'Tap', 'Pool Table', 'Jukebox'] },
      { level: 4, label: '___ land', items: ['Wonder', 'Main', 'Heart', 'Wet'] }
    ],
    decoy: { tile: 'Optus', also: 'Australian telcos' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for cheat', items: ['Dupe', 'Con', 'Bilks', 'Fleece'] },
      { level: 2, label: 'Sheep products', items: ['Lanolin', 'Mutton', 'Merino', 'Shearling'] },
      { level: 3, label: 'Arguments against', items: ['Flaw', 'Catch', 'Drawback', 'Snag'] },
      { level: 4, label: '___ ring', items: ['Boxing', 'Onion', 'Key', 'Mood'] }
    ],
    decoy: { tile: 'Fleece', also: 'Sheep products' }
  },
  {
    groups: [
      { level: 1, label: 'Types of flower', items: ['Tulip', 'Dahlia', 'Iris', 'Peony'] },
      { level: 2, label: 'Parts of the eye', items: ['Cornea', 'Pupil', 'Retina', 'Lens'] },
      { level: 3, label: 'Words for a student', items: ['Scholar', 'Trainee', 'Novice', 'Intern'] },
      { level: 4, label: 'Starting with a colour', items: ['Redwood', 'Bluebell', 'Greenhouse', 'Blackberry'] }
    ],
    decoy: { tile: 'Iris', also: 'Parts of the eye' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for hide', items: ['Stash', 'Tuck', 'Conceal', 'Cache'] },
      { level: 2, label: 'Words for money', items: ['Dough', 'Loot', 'Dosh', 'Readies'] },
      { level: 3, label: 'Baking ingredients', items: ['Flour', 'Yeast', 'Sugar', 'Shortening'] },
      { level: 4, label: '___ coat', items: ['Trench', 'Rain', 'Waist', 'Over'] }
    ],
    decoy: { tile: 'Cache', also: 'Homophone of cash' }
  },
  {
    groups: [
      { level: 1, label: 'Things in a cinema', items: ['Trailer', 'Popcorn', 'Usher', 'Aisle'] },
      { level: 2, label: 'R&B singers', items: ['Brandy', 'Alicia', 'Aaliyah', 'Ciara'] },
      { level: 3, label: 'Parts of a church', items: ['Nave', 'Pew', 'Altar', 'Chancel'] },
      { level: 4, label: '___ bell', items: ['Cow', 'Door', 'Dumb', 'Blue'] }
    ],
    decoy: { tile: 'Usher', also: 'R&B singers' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for ruin', items: ['Wreck', 'Trash', 'Spoil', 'Botch'] },
      { level: 2, label: 'Australian coin animals', items: ['Echidna', 'Lyrebird', 'Platypus', 'Emu'] },
      { level: 3, label: 'Things that expire', items: ['Passport', 'Milk', 'Lease', 'Coupon'] },
      { level: 4, label: 'Words after "French"', items: ['Press', 'Fries', 'Horn', 'Toast'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Types of coffee bean or roast', items: ['Arabica', 'Robusta', 'Liberica', 'Excelsa'] },
      { level: 2, label: 'Things with strings', items: ['Violin', 'Kite', 'Puppet', 'Apron'] },
      { level: 3, label: 'Greek letters', items: ['Gamma', 'Sigma', 'Omega', 'Lambda'] },
      { level: 4, label: 'Words after "Dutch"', items: ['Oven', 'Courage', 'Uncle', 'Auction'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for smart', items: ['Sharp', 'Astute', 'Bright', 'Keen'] },
      { level: 2, label: 'Types of knife', items: ['Cleaver', 'Paring', 'Santoku', 'Boning'] },
      { level: 3, label: 'Words for mourning', items: ['Wail', 'Lament', 'Grieve', 'Mourn'] },
      { level: 4, label: 'Words after "Pocket"', items: ['Knife', 'Money', 'Dial', 'Veto'] }
    ],
    decoy: { tile: 'Keen', also: 'Words for mourning' }
  },
  {
    groups: [
      { level: 1, label: 'Things at the beach', items: ['Surfboard', 'Esky', 'Parasol', 'Bucket'] },
      { level: 2, label: 'Things in a symphony', items: ['Cello', 'Timpani', 'Harp', 'Viola'] },
      { level: 3, label: 'Shakespeare heroines', items: ['Juliet', 'Portia', 'Cordelia', 'Ophelia'] },
      { level: 4, label: 'Words after "Magic"', items: ['Carpet', 'Marker', 'Trick', 'Mushroom'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for break', items: ['Snap', 'Crack', 'Split', 'Shatter'] },
      { level: 2, label: 'European cities', items: ['Prague', 'Krakow', 'Bruges', 'Ghent'] },
      { level: 3, label: 'Bowling terms', items: ['Strike', 'Frame', 'Hook', 'Pocket'] },
      { level: 4, label: 'Words after "Paper"', items: ['Trail', 'Tiger', 'Weight', 'Plane'] }
    ],
    decoy: { tile: 'Split', also: 'European cities (Split, Croatia)' }
  },
  {
    groups: [
      { level: 1, label: 'Types of nut or seed', items: ['Sesame', 'Poppy', 'Flax', 'Chia'] },
      { level: 2, label: 'Classic children\'s shows', items: ['Play School', 'Bananas', 'Wiggles', 'Round the Twist'] },
      { level: 3, label: 'Things on a map', items: ['Legend', 'Scale', 'Grid', 'Contour'] },
      { level: 4, label: 'Drop the first letter for a body part', items: ['Chair', 'Clip', 'Dear', 'Crib'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for shine', items: ['Gleam', 'Glint', 'Glow', 'Beam'] },
      { level: 2, label: 'Gymnastics apparatus', items: ['Vault', 'Pommel', 'Bars', 'Floor'] },
      { level: 3, label: 'Things in carpentry', items: ['Joist', 'Stud', 'Rafter', 'Lintel'] },
      { level: 4, label: '___ worm', items: ['Book', 'Inch', 'Earth', 'Silk'] }
    ],
    decoy: { tile: 'Beam', also: 'Gymnastics apparatus' }
  },
  {
    groups: [
      { level: 1, label: 'Types of salt or seasoning', items: ['Kosher', 'Flake', 'Celery', 'Smoked'] },
      { level: 2, label: 'Kinds of lizard', items: ['Gecko', 'Skink', 'Iguana', 'Goanna'] },
      { level: 3, label: 'Golf terms', items: ['Birdie', 'Eagle', 'Bogey', 'Albatross'] },
      { level: 4, label: '___ berry', items: ['Elder', 'Black', 'Huckle', 'Cran'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for dry', items: ['Arid', 'Parched', 'Sere', 'Barren'] },
      { level: 2, label: 'Things in a laundry', items: ['Peg', 'Hamper', 'Iron', 'Detergent'] },
      { level: 3, label: 'Golf clubs', items: ['Driver', 'Wedge', 'Putter', 'Wood'] },
      { level: 4, label: '___ cap', items: ['Hub', 'Night', 'Ice', 'Skull'] }
    ],
    decoy: { tile: 'Iron', also: 'Golf clubs' }
  },
  {
    groups: [
      { level: 1, label: 'Types of noodle', items: ['Udon', 'Soba', 'Ramen', 'Laksa'] },
      { level: 2, label: 'Things that ring', items: ['Alarm', 'Bell', 'Buzzer', 'Chime'] },
      { level: 3, label: 'Roman numerals (as words)', items: ['Mix', 'Lid', 'Dim', 'Civic'] },
      { level: 4, label: '___ pan', items: ['Dead', 'Dust', 'Sauce', 'Peter'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for copy', items: ['Ape', 'Mimic', 'Echo', 'Parrot'] },
      { level: 2, label: 'Mythological nymphs and figures', items: ['Siren', 'Dryad', 'Muse', 'Oracle'] },
      { level: 3, label: 'Tropical birds', items: ['Toucan', 'Macaw', 'Cockatoo', 'Lorikeet'] },
      { level: 4, label: '___ foot', items: ['Big', 'Flat', 'Crow', 'Tender'] }
    ],
    decoy: { tile: 'Parrot', also: 'Tropical birds' }
  },
  {
    groups: [
      { level: 1, label: 'Things in a courtroom trial', items: ['Witness', 'Verdict', 'Appeal', 'Brief'] },
      { level: 2, label: 'Synonyms for short', items: ['Terse', 'Curt', 'Pithy', 'Snappy'] },
      { level: 3, label: 'Parts of a guitar', items: ['Fret', 'Bridge', 'Nut', 'Pickguard'] },
      { level: 4, label: '___ pot', items: ['Jack', 'Crack', 'Melt', 'Hot'] }
    ],
    decoy: { tile: 'Brief', also: 'Synonyms for short' }
  },
  {
    groups: [
      { level: 1, label: 'Types of salad green', items: ['Rocket', 'Endive', 'Cos', 'Watercress'] },
      { level: 2, label: 'Spacecraft and launchers', items: ['Shuttle', 'Probe', 'Lander', 'Capsule'] },
      { level: 3, label: 'Greek islands', items: ['Rhodes', 'Crete', 'Corfu', 'Mykonos'] },
      { level: 4, label: '___ ship', items: ['Flag', 'Friend', 'Hard', 'Scholar'] }
    ],
    decoy: { tile: 'Rocket', also: 'Spacecraft and launchers' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for complain', items: ['Whinge', 'Gripe', 'Moan', 'Carp'] },
      { level: 2, label: 'Freshwater fish', items: ['Trout', 'Perch', 'Bream', 'Pike'] },
      { level: 3, label: 'Medieval weapons', items: ['Mace', 'Lance', 'Halberd', 'Flail'] },
      { level: 4, label: 'Words before "stone"', items: ['Brim', 'Birth', 'Gall', 'Hail'] }
    ],
    decoy: { tile: 'Carp', also: 'Freshwater fish' }
  },
  {
    groups: [
      { level: 1, label: 'Types of sweater or knit', items: ['Jumper', 'Pullover', 'Hoodie', 'Fleece'] },
      { level: 2, label: 'Things that jump', items: ['Kangaroo', 'Flea', 'Frog', 'Salmon'] },
      { level: 3, label: 'Parts of a theatre', items: ['Stalls', 'Wings', 'Pit', 'Foyer'] },
      { level: 4, label: '___ storm', items: ['Brain', 'Dust', 'Fire', 'Sand'] }
    ],
    decoy: { tile: 'Jumper', also: 'Things that jump' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for soft', items: ['Plush', 'Downy', 'Supple', 'Mellow'] },
      { level: 2, label: 'Things filled with feathers', items: ['Quilt', 'Pillow', 'Doona', 'Cushion'] },
      { level: 3, label: 'Australian bushrangers', items: ['Kelly', 'Hall', 'Gardiner', 'Thunderbolt'] },
      { level: 4, label: '___ wave', items: ['Heat', 'Brain', 'Micro', 'Shock'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Types of curry', items: ['Korma', 'Vindaloo', 'Madras', 'Rogan Josh'] },
      { level: 2, label: 'Indian cities (former names)', items: ['Bombay', 'Calcutta', 'Poona', 'Cochin'] },
      { level: 3, label: 'Things in a spice rack', items: ['Clove', 'Nutmeg', 'Fennel', 'Anise'] },
      { level: 4, label: 'Words before "chair"', items: ['High', 'Push', 'Sedan', 'Easy'] }
    ],
    decoy: { tile: 'Madras', also: 'Indian cities (former names)' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for walk heavily', items: ['Trudge', 'Plod', 'Stomp', 'Lumber'] },
      { level: 2, label: 'Timber terms', items: ['Plank', 'Batten', 'Veneer', 'Plywood'] },
      { level: 3, label: 'Dance styles', items: ['Jive', 'Swing', 'Polka', 'Cha-Cha'] },
      { level: 4, label: '___ hood', items: ['Child', 'Brother', 'Robin', 'Knight'] }
    ],
    decoy: { tile: 'Lumber', also: 'Timber terms' }
  },
  {
    groups: [
      { level: 1, label: 'Things in a camping pack', items: ['Swag', 'Torch', 'Billy', 'Tarp'] },
      { level: 2, label: 'Slang for loot', items: ['Bling', 'Booty', 'Stash', 'Haul'] },
      { level: 3, label: 'Classic Aussie beers', items: ['VB', 'Tooheys', 'Coopers', 'Carlton'] },
      { level: 4, label: '___ skin', items: ['Sheep', 'Pig', 'Thick', 'Mole'] }
    ],
    decoy: { tile: 'Swag', also: 'Slang for loot' }
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for shrink', items: ['Dwindle', 'Wane', 'Ebb', 'Recede'] },
      { level: 2, label: 'Tide and coast words', items: ['Swell', 'Surf', 'Shoal', 'Break'] },
      { level: 3, label: 'Things in an orchestra', items: ['Baton', 'Score', 'Podium', 'Stand'] },
      { level: 4, label: '___ cake', items: ['Fruit', 'Beef', 'Short', 'Patty'] }
    ],
    decoy: { tile: 'Ebb', also: 'Tide and coast words' }
  },
  {
    groups: [
      { level: 1, label: 'Types of melon', items: ['Rockmelon', 'Honeydew', 'Galia', 'Cantaloupe'] },
      { level: 2, label: 'Things that glow', items: ['Ember', 'Firefly', 'Neon', 'Lantern'] },
      { level: 3, label: 'Classic Aussie films', items: ['The Castle', 'Muriel\'s Wedding', 'Gallipoli', 'Picnic'] },
      { level: 4, label: 'Words before "worm"', items: ['Ring', 'Glow', 'Tape', 'Ear'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for praise', items: ['Laud', 'Hail', 'Extol', 'Acclaim'] },
      { level: 2, label: 'Forms of precipitation', items: ['Sleet', 'Snow', 'Graupel', 'Mist'] },
      { level: 3, label: 'Things in a classroom', items: ['Chalk', 'Easel', 'Globe', 'Atlas'] },
      { level: 4, label: '___ play', items: ['Fair', 'Word', 'Horse', 'Power'] }
    ],
    decoy: { tile: 'Hail', also: 'Forms of precipitation' }
  },
  {
    groups: [
      { level: 1, label: 'Types of pasta sauce', items: ['Carbonara', 'Bolognese', 'Arrabbiata', 'Puttanesca'] },
      { level: 2, label: 'Italian regions', items: ['Tuscany', 'Umbria', 'Puglia', 'Sicily'] },
      { level: 3, label: 'Things that are whisked', items: ['Cream', 'Batter', 'Eggs', 'Matcha'] },
      { level: 4, label: '___ bug', items: ['Lady', 'Jitter', 'Shutter', 'Bed'] }
    ]
  },
  {
    groups: [
      { level: 1, label: 'Synonyms for tiny bit', items: ['Iota', 'Whit', 'Jot', 'Scrap'] },
      { level: 2, label: 'Things in a recycling bin', items: ['Carton', 'Tin', 'Bottle', 'Foil'] },
      { level: 3, label: 'Fencing terms', items: ['Epee', 'Sabre', 'Parry', 'Lunge'] },
      { level: 4, label: 'More homophones of letters', items: ['Cue', 'Jay', 'Eye', 'Why'] }
    ],
    decoy: { tile: 'Foil', also: 'Fencing terms' }
  }
];
