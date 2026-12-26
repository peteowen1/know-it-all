// Weekly Themed Five rounds (1-18 of 52) for The Saturday Paper.
// Alternates between named themes (`kind: 'theme'`) and Only Connect / Saturday Quiz Time
// style mystery connection rounds (`kind: 'mystery'`, where Q5 asks what links Q1-Q4).

export const WEEKLY_THEMES_A = [
  {
    id: 'bridges',
    kind: 'theme',
    title: 'Bridges',
    blurb: 'Five famous crossings from Sydney to southern France.',
    questions: [
      {
        id: 'wt_bridges_1', category: 'aus_history', difficulty: 'easy',
        question: 'Which nickname did Sydneysiders give the Sydney Harbour Bridge because of its arching steel profile?',
        answer: 'The Coathanger',
        distractors: ['The Iron Spine', 'The Steel Bow', 'The Ribcage'],
        explanation: 'Opened in March 1932, the bridge rises 134 metres above Sydney Harbour and quickly earned its domestic nickname.',
        hook: 'A steel arch shaped like a giant coathanger.'
      },
      {
        id: 'wt_bridges_2', category: 'geography', difficulty: 'medium',
        question: 'Which Venetian bridge links the Doge\'s Palace to the old prisons across the Rio di Palazzo?',
        answer: 'Bridge of Sighs',
        distractors: ['Rialto Bridge', 'Ponte Vecchio', 'Ponte dell\'Accademia'],
        explanation: 'Lord Byron popularised the name in the 19th century, imagining convicts sighing at their last glimpse of Venice.',
        hook: 'Prisoners sighed on their walk from palace to cell.'
      },
      {
        id: 'wt_bridges_3', category: 'geography', difficulty: 'medium',
        question: 'What is the official name of the reddish-orange paint used on San Francisco\'s Golden Gate Bridge?',
        answer: 'International Orange',
        distractors: ['Pacific Vermilion', 'Signal Crimson', 'Burnt Sienna'],
        explanation: 'Consulting architect Irving Morrow chose International Orange so the towers would stand out through bay fog.',
        hook: 'International Orange keeps the Golden Gate visible in fog.'
      },
      {
        id: 'wt_bridges_4', category: 'aus_history', difficulty: 'medium',
        question: 'Which Brisbane landmark opened in 1940 and honours a Queensland public servant rather than a tale?',
        answer: 'Story Bridge',
        distractors: ['Gateway Bridge', 'Victoria Bridge', 'Kurilpa Bridge'],
        explanation: 'It honours John Douglas Story, who championed the cantilever bridge engineered by John Bradfield.',
        hook: 'John Douglas Story gave Brisbane its Story Bridge.'
      },
      {
        id: 'wt_bridges_5', category: 'geography', difficulty: 'hard',
        question: 'Which cable-stayed viaduct in southern France stands taller at its highest mast than the Eiffel Tower?',
        answer: 'Millau Viaduct',
        distractors: ['Normandy Bridge', 'Garabit Viaduct', 'Pont du Gard'],
        explanation: 'Designed by Michel Virlogeux and Norman Foster, the Millau Viaduct peaks at 343 metres above the Tarn Valley.',
        hook: 'Millau reaches 343 metres, topping the Eiffel Tower.'
      }
    ]
  },
  {
    id: 'mystery_wine_regions',
    kind: 'mystery',
    title: 'Australian wine regions',
    blurb: 'Spot the hidden link across the first four answers.',
    questions: [
      {
        id: 'wt_mwine_1', category: 'food_drink', difficulty: 'easy',
        question: 'Which fruit gave English its name for the colour between red and yellow?',
        answer: 'Orange',
        distractors: ['Apricot', 'Saffron', 'Tangerine'],
        explanation: 'Before sweet oranges reached Europe, English speakers simply called the hue "yellow-red".',
        hook: 'The fruit arrived first; the colour word followed.'
      },
      {
        id: 'wt_mwine_2', category: 'geography', difficulty: 'medium',
        question: 'Which New South Wales river reaches the Tasman Sea at Newcastle?',
        answer: 'Hunter',
        distractors: ['Hawkesbury', 'Clarence', 'Shoalhaven'],
        explanation: 'Named for Governor John Hunter in 1797, it drains one of Australia\'s oldest settled valleys.',
        hook: 'Newcastle sits at the mouth of the Hunter.'
      },
      {
        id: 'wt_mwine_3', category: 'geography', difficulty: 'medium',
        question: 'Which Irish county is home to the Cliffs of Moher and the limestone Burren?',
        answer: 'Clare',
        distractors: ['Kerry', 'Galway', 'Donegal'],
        explanation: 'County Clare lies on Ireland\'s wild Atlantic coast in the province of Munster.',
        hook: 'Cliffs of Moher stand in County Clare.'
      },
      {
        id: 'wt_mwine_4', category: 'sports', difficulty: 'easy',
        question: 'Which chess piece can never legally be captured and ends the game when trapped?',
        answer: 'King',
        distractors: ['Queen', 'Rook', 'Bishop'],
        explanation: 'Checkmate ends the game on the move before the king would be taken.',
        hook: 'Protect the king above all else.'
      },
      {
        id: 'wt_mwine_5', category: 'food_drink', difficulty: 'medium',
        question: 'What connects the previous four answers: Orange, Hunter, Clare and King?',
        answer: 'Australian wine regions',
        distractors: ['Tasmanian rivers', 'Melbourne Cup winners', 'Royal Australian Navy ships'],
        explanation: 'Orange and the Hunter Valley (NSW), Clare Valley (SA) and King Valley (VIC) are all renowned Australian wine regions.',
        hook: 'Pour a glass from Orange, Hunter, Clare or King.'
      }
    ]
  },
  {
    id: 'starts_with_k',
    kind: 'theme',
    title: 'All answers start with K',
    blurb: 'Every answer in this round begins with the letter K.',
    questions: [
      {
        id: 'wt_k_1', category: 'science', difficulty: 'easy',
        question: 'Which noble gas shares its name with Superman\'s destroyed home planet?',
        answer: 'Krypton',
        distractors: ['Kalium', 'Kevlar', 'Keratin'],
        explanation: 'Discovered in 1898 by William Ramsay and Morris Travers, krypton\'s name comes from the Greek for "hidden".',
        hook: 'Krypton is element 36 and the Man of Steel\'s birthplace.'
      },
      {
        id: 'wt_k_2', category: 'geography', difficulty: 'medium',
        question: 'Which Tanzanian stratovolcano is Africa\'s highest mountain?',
        answer: 'Kilimanjaro',
        distractors: ['Kenya', 'Karisimbi', 'Kibo'],
        explanation: 'Rising 5,895 metres above sea level, Mount Kilimanjaro is also the tallest free-standing mountain on Earth.',
        hook: 'Kilimanjaro tops Africa at 5,895 metres.'
      },
      {
        id: 'wt_k_3', category: 'food_drink', difficulty: 'medium',
        question: 'Which fermented Korean side dish is most famously made from napa cabbage and chilli?',
        answer: 'Kimchi',
        distractors: ['Kombucha', 'Kefir', 'Katsu'],
        explanation: 'Korea has hundreds of regional kimchi varieties, and kimjang (making it together) is on UNESCO\'s heritage list.',
        hook: 'Kimchi is Korea\'s tangy fermented staple.'
      },
      {
        id: 'wt_k_4', category: 'aus_history', difficulty: 'medium',
        question: 'Which Northern Territory national park is Australia\'s largest terrestrial park and home to Nourlangie rock art?',
        answer: 'Kakadu',
        distractors: ['Karijini', 'Kosciuszko', 'Ku-ring-gai'],
        explanation: 'Covering nearly 20,000 square kilometres, Kakadu is dual-listed by UNESCO for both natural and cultural heritage.',
        hook: 'Kakadu spans nearly 20,000 square kilometres in the Top End.'
      },
      {
        id: 'wt_k_5', category: 'arts_lit', difficulty: 'hard',
        question: 'Which Russian-born pioneer of abstract art painted Yellow-Red-Blue and co-founded Der Blaue Reiter?',
        answer: 'Kandinsky',
        distractors: ['Klimt', 'Klee', 'Kahlo'],
        explanation: 'Wassily Kandinsky experienced synaesthesia, hearing colours as musical sounds when composing his canvases.',
        hook: 'Kandinsky painted music in abstract colour.'
      }
    ]
  },
  {
    id: 'mystery_monopoly',
    kind: 'mystery',
    title: 'London Monopoly properties',
    blurb: 'Four seemingly unrelated clues hiding a board-game secret.',
    questions: [
      {
        id: 'wt_mmono_1', category: 'world_leaders', difficulty: 'easy',
        question: 'Which London thoroughfare is shorthand for the British civil service and government ministries?',
        answer: 'Whitehall',
        distractors: ['Downing', 'Westminster', 'Thames'],
        explanation: 'Running from Trafalgar Square to Parliament Square, Whitehall houses the Foreign Office, Treasury and Cabinet Office.',
        hook: 'Whitehall means Britain\'s civil service.'
      },
      {
        id: 'wt_mmono_2', category: 'arts_lit', difficulty: 'medium',
        question: 'Which historic London street was the traditional home of Britain\'s national newspapers?',
        answer: 'Fleet Street',
        distractors: ['Baker Street', 'Savile Row', 'Carnaby Street'],
        explanation: 'Printing presses lined Fleet Street from 1500 until the late 1980s, and the phrase still denotes the British press.',
        hook: 'Fleet Street was British journalism\'s old address.'
      },
      {
        id: 'wt_mmono_3', category: 'geography', difficulty: 'medium',
        question: 'Which affluent West End district of London is named after an annual 17th-century spring festival?',
        answer: 'Mayfair',
        distractors: ['Belgravia', 'Chelsea', 'Kensington'],
        explanation: 'The fortnight-long May Fair was held on the site from 1686 before the area was developed into luxury townhouses.',
        hook: 'Mayfair began as a literal May festival.'
      },
      {
        id: 'wt_mmono_4', category: 'language', difficulty: 'medium',
        question: 'Which English word means both a single fibre of thread and the shore of a sea or river?',
        answer: 'Strand',
        distractors: ['Weft', 'Shoal', 'Bank'],
        explanation: 'Old English "strand" meant shore — which is also why London\'s Strand runs parallel to the Thames.',
        hook: 'A strand is a thread or a shoreline.'
      },
      {
        id: 'wt_mmono_5', category: 'pop_culture', difficulty: 'medium',
        question: 'What connects Whitehall, Fleet Street, Mayfair and Strand?',
        answer: 'London Monopoly properties',
        distractors: ['Stops on the Circle line', 'Dickens novel titles', 'Ships of the First Fleet'],
        explanation: 'All four are classic properties on the standard British Monopoly board.',
        hook: 'Pass Go and land on Whitehall, Fleet Street, Strand or Mayfair.'
      }
    ]
  },
  {
    id: 'aussie_islands',
    kind: 'theme',
    title: 'Australian islands',
    blurb: 'Five islands around Australia, from quokkas to red crabs.',
    questions: [
      {
        id: 'wt_aisl_1', category: 'geography', difficulty: 'easy',
        question: 'Which island off Perth is famous for its smiling quokkas and car-free cycling roads?',
        answer: 'Rottnest Island',
        distractors: ['Garden Island', 'Penguin Island', 'Barrow Island'],
        explanation: 'Dutch explorer Willem de Vlamingh named it "Rat\'s Nest" in 1696 after mistaking quokkas for giant rats.',
        hook: 'Quokkas live on Rottnest, once called Rat\'s Nest.'
      },
      {
        id: 'wt_aisl_2', category: 'geography', difficulty: 'easy',
        question: 'Which world-heritage sand island off Queensland returned to its Butchulla name K\'gari in 2023?',
        answer: 'Fraser Island',
        distractors: ['Moreton Island', 'Stradbroke Island', 'Bribie Island'],
        explanation: 'At 123 kilometres long, K\'gari (formerly Fraser Island) is the largest sand island on Earth.',
        hook: 'K\'gari is the world\'s biggest sand island.'
      },
      {
        id: 'wt_aisl_3', category: 'science', difficulty: 'medium',
        question: 'Which Australian Indian Ocean territory stages an annual migration of tens of millions of red crabs?',
        answer: 'Christmas Island',
        distractors: ['Cocos Islands', 'Norfolk Island', 'Lord Howe Island'],
        explanation: 'Roads close and crab bridges open each wet season so the red crabs can march from forest to ocean to spawn.',
        hook: 'Red crabs carpet Christmas Island every wet season.'
      },
      {
        id: 'wt_aisl_4', category: 'geography', difficulty: 'medium',
        question: 'Which rugged island off south-eastern Tasmania is famous for its narrow sandy isthmus called The Neck?',
        answer: 'Bruny Island',
        distractors: ['Maria Island', 'Flinders Island', 'King Island'],
        explanation: 'The Neck connects North and South Bruny and is a major rookery for little penguins and short-tailed shearwaters.',
        hook: 'The Neck joins the two halves of Bruny Island.'
      },
      {
        id: 'wt_aisl_5', category: 'aus_history', difficulty: 'hard',
        question: 'Which remote sub-Antarctic Australian territory is home to Mawson Peak, taller than Mount Kosciuszko?',
        answer: 'Heard Island',
        distractors: ['Macquarie Island', 'Willis Island', 'Ashmore Reef'],
        explanation: 'Mawson Peak on Heard Island is an active volcano rising 2,745 metres — more than 500 metres taller than Kosciuszko.',
        hook: 'Heard Island\'s Mawson Peak beats Kosciuszko by 500 metres.'
      }
    ]
  },
  {
    id: 'mystery_cluedo',
    kind: 'mystery',
    title: 'Cluedo suspects',
    blurb: 'Four everyday clues hiding a murder-mystery connection.',
    questions: [
      {
        id: 'wt_mclue_1', category: 'food_drink', difficulty: 'easy',
        question: 'Which pungent yellow condiment is traditionally made in Dijon from brown seeds and verjuice?',
        answer: 'Mustard',
        distractors: ['Horseradish', 'Piccalilli', 'Wasabi'],
        explanation: 'Dijon\'s Jean Naigeon substituted acidic verjuice for vinegar in 1856, creating the modern French classic.',
        hook: 'Dijon made mustard famous.'
      },
      {
        id: 'wt_mclue_2', category: 'science', difficulty: 'easy',
        question: 'Which male bird fans out an iridescent train of tail coverts covered in eye-like spots?',
        answer: 'Peacock',
        distractors: ['Lyrebird', 'Pheasant', 'Cassowary'],
        explanation: 'Only the male is strictly a peacock; the female is a peahen and the species as a whole is peafowl.',
        hook: 'Only the male peafowl is a peacock.'
      },
      {
        id: 'wt_mclue_3', category: 'food_drink', difficulty: 'easy',
        question: 'Which stone fruit is dried to make prunes?',
        answer: 'Plum',
        distractors: ['Apricot', 'Fig', 'Date'],
        explanation: 'Certain high-sugar European plum varieties dry cleanly without fermenting around the stone.',
        hook: 'A prune is simply a dried plum.'
      },
      {
        id: 'wt_mclue_4', category: 'arts_lit', difficulty: 'medium',
        question: 'What is the first name of the determined heroine of Margaret Mitchell\'s Gone with the Wind?',
        answer: 'Scarlett',
        distractors: ['Melanie', 'Blanche', 'Vivien'],
        explanation: 'Vivien Leigh won her first Best Actress Oscar playing Scarlett O\'Hara in the 1939 film adaptation.',
        hook: 'Scarlett O\'Hara is the heroine of Tara.'
      },
      {
        id: 'wt_mclue_5', category: 'pop_culture', difficulty: 'easy',
        question: 'What connects Mustard, Peacock, Plum and Scarlett?',
        answer: 'Cluedo suspects',
        distractors: ['Pantone colours of the year', 'Classic racehorses', 'Wiggles characters'],
        explanation: 'Colonel Mustard, Mrs Peacock, Professor Plum and Miss Scarlett are four of the six original suspects in Cluedo.',
        hook: 'In the conservatory with the lead pipe: classic Cluedo suspects.'
      }
    ]
  },
  {
    id: 'named_after_people',
    kind: 'theme',
    title: 'Named after a real person',
    blurb: 'Five everyday things that carry a human surname.',
    questions: [
      {
        id: 'wt_epon_1', category: 'food_drink', difficulty: 'easy',
        question: 'Which meringue-based dessert popular in Australia and New Zealand honours a Russian ballerina?',
        answer: 'Pavlova',
        distractors: ['Melba', 'Lamington', 'Battenberg'],
        explanation: 'Anna Pavlova toured Australia and New Zealand in 1926, sparking a friendly trans-Tasman rivalry over who invented it.',
        hook: 'Anna Pavlova inspired the crisp-shelled dessert.'
      },
      {
        id: 'wt_epon_2', category: 'arts_lit', difficulty: 'easy',
        question: 'Which brass-bodied woodwind instrument was patented in 1846 by a Belgian instrument maker?',
        answer: 'Saxophone',
        distractors: ['Sousaphone', 'Theremin', 'Accordion'],
        explanation: 'Adolphe Sax invented the saxophone to bridge the tonal gap between brass and woodwind sections.',
        hook: 'Adolphe Sax gave his name to the saxophone.'
      },
      {
        id: 'wt_epon_3', category: 'language', difficulty: 'medium',
        question: 'Which verb meaning "to refuse to deal with as a protest" comes from an ostracised Irish land agent?',
        answer: 'Boycott',
        distractors: ['Gerrymander', 'Lynch', 'Bowdlerise'],
        explanation: 'In 1880, tenant farmers in County Mayo shunned Captain Charles Boycott so thoroughly his name entered English.',
        hook: 'Captain Charles Boycott was the first person boycotted.'
      },
      {
        id: 'wt_epon_4', category: 'world_leaders', difficulty: 'medium',
        question: 'Which everyday buttoned knitted jacket honours a British commander at the Battle of Balaclava?',
        answer: 'Cardigan',
        distractors: ['Raglan', 'Wellington', 'Mackintosh'],
        explanation: 'James Brudenell, 7th Earl of Cardigan, led the Charge of the Light Brigade and wore buttoned knitted waistcoats.',
        hook: 'The Earl of Cardigan popularised the buttoned knit.'
      },
      {
        id: 'wt_epon_5', category: 'language', difficulty: 'hard',
        question: 'Which French finance minister\'s penny-pinching gave English its word for a solid dark outline portrait?',
        answer: 'Silhouette',
        distractors: ['Guillotine', 'Chauvin', 'Daguerre'],
        explanation: 'Etienne de Silhouette imposed austere taxes in 1759, so cheap cut-paper shadow portraits were mocked with his name.',
        hook: 'Doing things "a la Silhouette" meant doing them on the cheap.'
      }
    ]
  },
  {
    id: 'mystery_elements',
    kind: 'mystery',
    title: 'Chemical elements',
    blurb: 'Four different worlds linked by the periodic table.',
    questions: [
      {
        id: 'wt_melem_1', category: 'mythology', difficulty: 'easy',
        question: 'Who was the Roman messenger god with winged sandals, counterpart to the Greek Hermes?',
        answer: 'Mercury',
        distractors: ['Apollo', 'Vulcan', 'Janus'],
        explanation: 'Mercury oversaw commerce, travellers and thieves, and also gave his name to the innermost planet.',
        hook: 'Winged-sandal Mercury carried messages for Rome.'
      },
      {
        id: 'wt_melem_2', category: 'arts_lit', difficulty: 'medium',
        question: 'In journalism, what is the opening sentence or paragraph of a news story called?',
        answer: 'Lead',
        distractors: ['Slug', 'Byline', 'Kicker'],
        explanation: 'Reporters sometimes spell it "lede" to distinguish it from the lead metal strips once used in typesetters\' trays.',
        hook: 'Don\'t bury the lead.'
      },
      {
        id: 'wt_melem_3', category: 'sports', difficulty: 'easy',
        question: 'Which category of golf club is numbered 3 through 9 and used for approach shots?',
        answer: 'Iron',
        distractors: ['Wood', 'Hybrid', 'Putter'],
        explanation: 'Higher-numbered irons have more loft, sending the ball higher and shorter onto the green.',
        hook: 'Pick a 7-iron for the approach.'
      },
      {
        id: 'wt_melem_4', category: 'pop_culture', difficulty: 'easy',
        question: 'What was the name of the Lone Ranger\'s loyal white horse?',
        answer: 'Silver',
        distractors: ['Trigger', 'Shadowfax', 'Scout'],
        explanation: '"Hi-Yo, Silver! Away!" became one of radio and television\'s most famous catchphrases.',
        hook: 'Hi-Yo, Silver!'
      },
      {
        id: 'wt_melem_5', category: 'science', difficulty: 'easy',
        question: 'What connects Mercury, Lead, Iron and Silver?',
        answer: 'Chemical elements',
        distractors: ['Names of planets', 'Copper alloys', 'Olympic medal grades'],
        explanation: 'All four are pure elements on the periodic table (Hg, Pb, Fe and Ag), each with a Latin-derived chemical symbol.',
        hook: 'Hg, Pb, Fe and Ag: four classic elements.'
      }
    ]
  },
  {
    id: 'food_with_places',
    kind: 'theme',
    title: 'Food with a place in its name',
    blurb: 'Five dishes that carry a city, state or region on the menu.',
    questions: [
      {
        id: 'wt_fplc_1', category: 'food_drink', difficulty: 'easy',
        question: 'Which hard Italian cheese with a nutty tang is named after Parma and Reggio Emilia?',
        answer: 'Parmesan',
        distractors: ['Pecorino', 'Provolone', 'Gorgonzola'],
        explanation: 'True Parmigiano-Reggiano must be aged at least 12 months in a strictly defined area of northern Italy.',
        hook: 'Parma gave its name to Parmesan.'
      },
      {
        id: 'wt_fplc_2', category: 'food_drink', difficulty: 'easy',
        question: 'Which baked dessert of ice cream and sponge sealed inside browned meringue is named after a US state?',
        answer: 'Baked Alaska',
        distractors: ['Key Lime Pie', 'Boston Cream Pie', 'Mississippi Mud'],
        explanation: 'Delmonico\'s in New York popularised the name in 1876 to celebrate the US purchase of Alaska.',
        hook: 'Ice cream insulated under meringue: Baked Alaska.'
      },
      {
        id: 'wt_fplc_3', category: 'food_drink', difficulty: 'medium',
        question: 'Which French composed salad of tuna, hard-boiled eggs, olives and anchovies honours a Riviera city?',
        answer: 'Salade Nicoise',
        distractors: ['Salade Lyonnaise', 'Salade Waldorf', 'Salade Caprese'],
        explanation: 'Named after Nice on the Cote d\'Azur, traditionalists still argue furiously over whether boiled potatoes belong in it.',
        hook: 'Nicoise means "in the style of Nice".'
      },
      {
        id: 'wt_fplc_4', category: 'food_drink', difficulty: 'medium',
        question: 'Which tri-coloured block of vanilla, chocolate and strawberry ice cream honours a southern Italian city?',
        answer: 'Neapolitan',
        distractors: ['Sicilian', 'Florentine', 'Venetian'],
        explanation: 'Italian immigrants from Naples brought layered spumone ice creams to the United States in the late 19th century.',
        hook: 'Neapolitan means "from Naples".'
      },
      {
        id: 'wt_fplc_5', category: 'food_drink', difficulty: 'hard',
        question: 'Which chocolate sponge cake layered with sour cherries, cream and kirsch takes its name from a German mountain range?',
        answer: 'Black Forest gateau',
        distractors: ['Sachertorte', 'Linzer torte', 'Bavarian cream'],
        explanation: 'Schwarzwalder Kirschtorte honours the sour-cherry brandy distilled in Germany\'s Black Forest.',
        hook: 'Kirsch from the Black Forest gives the gateau its name.'
      }
    ]
  },
  {
    id: 'mystery_aussie_pms',
    kind: 'mystery',
    title: 'Australian prime ministers',
    blurb: 'Four everyday clues sharing a Canberra connection.',
    questions: [
      {
        id: 'wt_mpm_1', category: 'arts_lit', difficulty: 'easy',
        question: 'What is the surname of Sherlock Holmes\'s loyal biographer and medical sidekick?',
        answer: 'Watson',
        distractors: ['Lestrade', 'Hudson', 'Mycroft'],
        explanation: 'Dr John H. Watson narrates all but four of Arthur Conan Doyle\'s Sherlock Holmes stories.',
        hook: 'Elementary, my dear Watson.'
      },
      {
        id: 'wt_mpm_2', category: 'language', difficulty: 'easy',
        question: 'Which word means both one side of a sheet in a book and a medieval knight\'s young attendant?',
        answer: 'Page',
        distractors: ['Folio', 'Squire', 'Quire'],
        explanation: 'The two senses come from completely different roots: Latin "pagina" for a leaf and Greek "paidion" for a boy.',
        hook: 'Turn the page, or summon the royal page.'
      },
      {
        id: 'wt_mpm_3', category: 'food_drink', difficulty: 'easy',
        question: 'Which four-letter word names someone who prepares meals in a kitchen?',
        answer: 'Cook',
        distractors: ['Chef', 'Baker', 'Steward'],
        explanation: 'From Old English "coc", borrowed ultimately from Latin "coquus".',
        hook: 'Too many cooks spoil the broth.'
      },
      {
        id: 'wt_mpm_4', category: 'science', difficulty: 'medium',
        question: 'Which agile North American mammal of the weasel family shares its name with someone who casts a line?',
        answer: 'Fisher',
        distractors: ['Marten', 'Wolverine', 'Stoat'],
        explanation: 'Despite its name, the fisher rarely eats fish — it is one of the few predators skilled at hunting porcupines.',
        hook: 'The fisher hunts porcupines in North American forests.'
      },
      {
        id: 'wt_mpm_5', category: 'aus_history', difficulty: 'medium',
        question: 'What connects Watson, Page, Cook and Fisher?',
        answer: 'Australian prime ministers',
        distractors: ['Captains of the First Fleet', 'Archibald Prize winners', 'Australian test cricket captains'],
        explanation: 'Chris Watson, Andrew Fisher, Joseph Cook and Earle Page all served as Prime Minister of Australia.',
        hook: 'Early Australian PMs: Watson, Fisher, Cook and Page.'
      }
    ]
  },
  {
    id: 'famous_ships',
    kind: 'theme',
    title: 'Famous ships',
    blurb: 'Five legendary vessels that changed history or sparked mysteries.',
    questions: [
      {
        id: 'wt_ships_1', category: 'aus_history', difficulty: 'easy',
        question: 'On which converted Whitby collier did James Cook chart New Zealand and Australia\'s east coast?',
        answer: 'HMS Endeavour',
        distractors: ['HMS Resolution', 'HMS Bounty', 'HMS Sirius'],
        explanation: 'Originally launched as the coal ship Earl of Pembroke, Endeavour was chosen for its flat bottom and sturdy hull.',
        hook: 'Cook\'s Endeavour began life hauling coal.'
      },
      {
        id: 'wt_ships_2', category: 'science', difficulty: 'easy',
        question: 'Which Royal Navy brig-sloop carried Charles Darwin around the world on a five-year voyage?',
        answer: 'HMS Beagle',
        distractors: ['HMS Challenger', 'HMS Terror', 'HMS Discovery'],
        explanation: 'Darwin\'s observations in the Galapagos Islands during the 1831-1836 voyage shaped On the Origin of Species.',
        hook: 'Darwin sailed on the Beagle.'
      },
      {
        id: 'wt_ships_3', category: 'world_leaders', difficulty: 'easy',
        question: 'Which White Star liner struck an iceberg in the North Atlantic on 14 April 1912?',
        answer: 'RMS Titanic',
        distractors: ['RMS Lusitania', 'RMS Carpathia', 'RMS Olympic'],
        explanation: 'Built in Belfast, Titanic sank on her maiden voyage from Southampton to New York; Carpathia rescued the survivors.',
        hook: 'Titanic sank on her maiden voyage in April 1912.'
      },
      {
        id: 'wt_ships_4', category: 'world_leaders', difficulty: 'medium',
        question: 'Which English merchant ship carried the Pilgrims to Plymouth, Massachusetts in 1620?',
        answer: 'Mayflower',
        distractors: ['Speedwell', 'Santa Maria', 'Golden Hind'],
        explanation: 'After a 66-day Atlantic crossing, the passengers signed the Mayflower Compact before stepping ashore.',
        hook: 'The Pilgrims crossed the Atlantic on the Mayflower.'
      },
      {
        id: 'wt_ships_5', category: 'world_leaders', difficulty: 'medium',
        question: 'Which American brigantine was found adrift and completely deserted off the Azores in December 1872?',
        answer: 'Mary Celeste',
        distractors: ['Flying Dutchman', 'Cutty Sark', 'SS Andrea Doria'],
        explanation: 'Her cargo of industrial alcohol and six months of supplies were intact, making her history\'s most famous ghost ship.',
        hook: 'Mary Celeste was found intact with every soul gone.'
      }
    ]
  },
  {
    id: 'mystery_chess',
    kind: 'mystery',
    title: 'Chess pieces',
    blurb: 'Four clues from war, music and cinema that meet on 64 squares.',
    questions: [
      {
        id: 'wt_mches_1', category: 'world_leaders', difficulty: 'easy',
        question: 'What title was given to a mounted armoured warrior sworn to serve a medieval lord?',
        answer: 'Knight',
        distractors: ['Yeoman', 'Vassal', 'Paladin'],
        explanation: 'Knights trained first as pages and squires before being dubbed in a ceremony of chivalry.',
        hook: 'Armoured horsemen of the Middle Ages were knights.'
      },
      {
        id: 'wt_mches_2', category: 'mythology', difficulty: 'easy',
        question: 'Which senior Christian cleric oversees a diocese and carries a crooked staff called a crosier?',
        answer: 'Bishop',
        distractors: ['Abbot', 'Deacon', 'Vicar'],
        explanation: 'The word comes from the Greek "episkopos", meaning overseer.',
        hook: 'A bishop oversees a diocese.'
      },
      {
        id: 'wt_mches_3', category: 'pop_culture', difficulty: 'easy',
        question: 'Which British rock band fronted by Freddie Mercury stole the show at Live Aid in 1985?',
        answer: 'Queen',
        distractors: ['Genesis', 'Status Quo', 'The Who'],
        explanation: 'Their 21-minute Wembley set is widely voted the greatest live performance in rock history.',
        hook: 'Freddie Mercury led Queen at Live Aid.'
      },
      {
        id: 'wt_mches_4', category: 'pop_culture', difficulty: 'easy',
        question: 'What is the title of the beloved 1997 Working Dog film about Darryl Kerrigan fighting for his home near Melbourne Airport?',
        answer: 'The Castle',
        distractors: ['The Dish', 'The Nugget', 'The Club'],
        explanation: '"Tell him he\'s dreaming" and "It\'s the vibe" entered the Australian lexicon overnight.',
        hook: 'A man\'s home is his castle.'
      },
      {
        id: 'wt_mches_5', category: 'sports', difficulty: 'easy',
        question: 'What connects Knight, Bishop, Queen and Castle?',
        answer: 'Chess pieces',
        distractors: ['Tarot suits', 'Heraldic crests', 'Melbourne pubs'],
        explanation: 'Knight, bishop, queen and rook (commonly called the castle) are four of the pieces on a chessboard.',
        hook: 'Line them up on the back rank: chess pieces.'
      }
    ]
  },
  {
    id: 'colours_in_disguise',
    kind: 'theme',
    title: 'Colours in disguise',
    blurb: 'Every correct answer in this round is a shade or colour.',
    questions: [
      {
        id: 'wt_col_1', category: 'science', difficulty: 'easy',
        question: 'Which deep blue-violet hue sits between blue and violet in Isaac Newton\'s seven-colour rainbow?',
        answer: 'Indigo',
        distractors: ['Cobalt', 'Cerulean', 'Ultramarine'],
        explanation: 'Newton added indigo partly because he wanted the rainbow\'s colours to match the seven notes of a musical scale.',
        hook: 'ROYGBIV: the I stands for indigo.'
      },
      {
        id: 'wt_col_2', category: 'aus_history', difficulty: 'easy',
        question: 'Which earthy yellow-to-red clay pigment has been used in Aboriginal rock art and ceremony for tens of thousands of years?',
        answer: 'Ochre',
        distractors: ['Sienna', 'Umber', 'Terracotta'],
        explanation: 'Iron-oxide ochre quarries such as Wilgie Mia in Western Australia were major Aboriginal trade centres.',
        hook: 'Ochre is Australia\'s oldest natural pigment.'
      },
      {
        id: 'wt_col_3', category: 'science', difficulty: 'medium',
        question: 'Which greenish-blue ink is represented by the letter C in the CMYK printing model?',
        answer: 'Cyan',
        distractors: ['Cerise', 'Chartreuse', 'Crimson'],
        explanation: 'CMYK stands for cyan, magenta, yellow and key (black), the four standard process inks in colour printing.',
        hook: 'C in CMYK is cyan.'
      },
      {
        id: 'wt_col_4', category: 'science', difficulty: 'medium',
        question: 'Which pale purple shade became the world\'s first synthetic aniline dye, discovered accidentally by 18-year-old William Perkin?',
        answer: 'Mauve',
        distractors: ['Magenta', 'Lilac', 'Lavender'],
        explanation: 'Perkin was trying to synthesise quinine from coal tar in 1856 when he created mauveine, sparking a Victorian craze.',
        hook: 'Perkin\'s accidental coal-tar dye kicked off the mauve craze.'
      },
      {
        id: 'wt_col_5', category: 'arts_lit', difficulty: 'hard',
        question: 'Which brilliant scarlet pigment was traditionally ground from the mercury-rich mineral cinnabar?',
        answer: 'Vermilion',
        distractors: ['Carmine', 'Alizarin', 'Cadmium'],
        explanation: 'Prized from Roman frescoes to Chinese lacquerware, vermilion was later replaced by safer synthetic reds.',
        hook: 'Cinnabar ore was ground to make bright vermilion.'
      }
    ]
  },
  {
    id: 'mystery_arnotts',
    kind: 'mystery',
    title: 'Arnott\'s biscuits',
    blurb: 'Four places around the world that meet in an Aussie pantry.',
    questions: [
      {
        id: 'wt_marn_1', category: 'geography', difficulty: 'easy',
        question: 'What is the capital city of Jamaica?',
        answer: 'Kingston',
        distractors: ['Montego Bay', 'Port of Spain', 'Nassau'],
        explanation: 'Founded in 1692 after an earthquake destroyed Port Royal, Kingston sits beside the Blue Mountains.',
        hook: 'Kingston is Jamaica\'s capital.'
      },
      {
        id: 'wt_marn_2', category: 'geography', difficulty: 'easy',
        question: 'Which glamorous administrative area of Monaco is world-famous for its grand casino and Formula 1 hairpin?',
        answer: 'Monte Carlo',
        distractors: ['Fontvieille', 'Sanremo', 'Antibes'],
        explanation: 'Prince Charles III of Monaco opened the casino in the 1860s and named the rocky district after himself.',
        hook: 'Monte Carlo is Monaco\'s famous casino quarter.'
      },
      {
        id: 'wt_marn_3', category: 'geography', difficulty: 'easy',
        question: 'What demonym describes a person or architectural style from Venice?',
        answer: 'Venetian',
        distractors: ['Florentine', 'Genoese', 'Milanese'],
        explanation: 'Venetian blinds, Venetian glass and Venetian red all take their names from the lagoon city.',
        hook: 'From Venice: Venetian.'
      },
      {
        id: 'wt_marn_4', category: 'food_drink', difficulty: 'easy',
        question: 'Which Somerset village in south-west England gave its name to the world\'s most widely eaten cow\'s-milk cheese?',
        answer: 'Cheddar',
        distractors: ['Stilton', 'Wensleydale', 'Gloucester'],
        explanation: 'Local limestone caves in Cheddar Gorge provided cool, humid cellars ideal for maturing cheese.',
        hook: 'Cheddar Gorge in Somerset birthed cheddar cheese.'
      },
      {
        id: 'wt_marn_5', category: 'food_drink', difficulty: 'medium',
        question: 'What connects Kingston, Monte Carlo, Venetian and Cheddar?',
        answer: 'Classic Arnott\'s biscuits',
        distractors: ['Australian thoroughbred races', 'Varieties of potato', 'Orient Express carriages'],
        explanation: 'All four are iconic varieties in the Arnott\'s biscuit tin — staples of Australian morning teas.',
        hook: 'Open the Arnott\'s Assorted tin: Kingston, Monte Carlo, Venetian, Cheddar.'
      }
    ]
  },
  {
    id: 'accidental_inventions',
    kind: 'theme',
    title: 'Inventions by accident',
    blurb: 'Five world-changing breakthroughs nobody actually set out to make.',
    questions: [
      {
        id: 'wt_acc_1', category: 'science', difficulty: 'easy',
        question: 'Which life-saving antibiotic did Alexander Fleming spot in 1928 after mould contaminated a forgotten petri dish?',
        answer: 'Penicillin',
        distractors: ['Streptomycin', 'Insulin', 'Aspirin'],
        explanation: 'Australian pathologist Howard Florey and Ernst Chain later figured out how to purify and mass-produce it.',
        hook: 'Fleming\'s mouldy dish gave the world penicillin.'
      },
      {
        id: 'wt_acc_2', category: 'science', difficulty: 'easy',
        question: 'Which stationery staple came from a 3M chemist\'s failed attempt to formulate a super-strong aerospace glue?',
        answer: 'Post-it Notes',
        distractors: ['Scotch Tape', 'Liquid Paper', 'Blu Tack'],
        explanation: 'Spencer Silver made a weak, peelable adhesive; colleague Art Fry later realised it would hold bookmarks in his hymnal.',
        hook: 'A "failed" weak glue became Post-it Notes.'
      },
      {
        id: 'wt_acc_3', category: 'science', difficulty: 'easy',
        question: 'Which hook-and-loop fastener was inspired by burdock burrs sticking to Swiss engineer George de Mestral\'s dog?',
        answer: 'Velcro',
        distractors: ['Zipper', 'Press stud', 'Kevlar'],
        explanation: 'De Mestral combined the French words "velours" (velvet) and "crochet" (hook) to name his 1940s invention.',
        hook: 'Velours + crochet = Velcro, copied from burrs on a dog.'
      },
      {
        id: 'wt_acc_4', category: 'science', difficulty: 'medium',
        question: 'Which kitchen appliance was born when a chocolate bar melted in radar engineer Percy Spencer\'s pocket?',
        answer: 'Microwave oven',
        distractors: ['Induction cooktop', 'Toaster oven', 'Air fryer'],
        explanation: 'Testing a magnetron at Raytheon in 1945, Spencer next aimed it at popcorn kernels and watched them explode.',
        hook: 'A melted pocket chocolate bar sparked the microwave oven.'
      },
      {
        id: 'wt_acc_5', category: 'science', difficulty: 'hard',
        question: 'Which medical device did Wilson Greatbatch invent in 1956 after accidentally grabbing the wrong resistor for a heart-sound recorder?',
        answer: 'Pacemaker',
        distractors: ['Defibrillator', 'Stethoscope', 'ECG monitor'],
        explanation: 'The wrong resistor made his circuit pulse rhythmically like a human heartbeat, inspiring the implantable pacemaker.',
        hook: 'One wrong resistor pulsed like a heart and led to the pacemaker.'
      }
    ]
  },
  {
    id: 'mystery_shoe_parts',
    kind: 'mystery',
    title: 'Parts of a shoe',
    blurb: 'Four wildly different clues you can walk all over.',
    questions: [
      {
        id: 'wt_mshoe_1', category: 'science', difficulty: 'easy',
        question: 'Which muscular organ in the mouth is covered in tiny papillae that house taste buds?',
        answer: 'Tongue',
        distractors: ['Palate', 'Uvula', 'Epiglottis'],
        explanation: 'Contrary to the old schoolbook myth, all regions of the tongue can detect sweet, salty, sour, bitter and umami.',
        hook: 'Taste buds sit on the tongue.'
      },
      {
        id: 'wt_mshoe_2', category: 'science', difficulty: 'medium',
        question: 'Which prized European flatfish swims on its side with both eyes migrated onto the upper surface?',
        answer: 'Sole',
        distractors: ['Mackerel', 'Snapper', 'Mullet'],
        explanation: 'Dover sole is a classic of French haute cuisine, traditionally cooked whole in brown butter.',
        hook: 'Dover sole is a flatfish.'
      },
      {
        id: 'wt_mshoe_3', category: 'arts_lit', difficulty: 'easy',
        question: 'Which delicate openwork fabric made by looping or twisting fine thread made Belgian cities like Bruges famous?',
        answer: 'Lace',
        distractors: ['Tweed', 'Damask', 'Brocade'],
        explanation: 'Bobbin lace and needle lace were luxury status symbols across Renaissance Europe.',
        hook: 'Bruges is famous for handmade lace.'
      },
      {
        id: 'wt_mshoe_4', category: 'pop_culture', difficulty: 'medium',
        question: 'In professional wrestling jargon, what is a villainous performer who plays the bad guy called?',
        answer: 'Heel',
        distractors: ['Face', 'Mark', 'Jobber'],
        explanation: 'A hero is a "babyface" (or face), while a wrestler who betrays an ally makes a "heel turn".',
        hook: 'Turning villain in wrestling is a heel turn.'
      },
      {
        id: 'wt_mshoe_5', category: 'language', difficulty: 'easy',
        question: 'What connects Tongue, Sole, Lace and Heel?',
        answer: 'Parts of a shoe',
        distractors: ['Parts of a saddle', 'Types of dance step', 'Anatomy of a fish'],
        explanation: 'Every shoe has a tongue, a sole, a heel — and most have laces too.',
        hook: 'Lace up: tongue, sole, lace and heel are parts of a shoe.'
      }
    ]
  },
  {
    id: 'starts_with_m',
    kind: 'theme',
    title: 'All answers start with M',
    blurb: 'Every answer in this round begins with the letter M.',
    questions: [
      {
        id: 'wt_m_1', category: 'geography', difficulty: 'easy',
        question: 'Which 15th-century Inca citadel perches high in the Peruvian Andes above the Sacred Valley?',
        answer: 'Machu Picchu',
        distractors: ['Monte Alban', 'Mesa Verde', 'Mycenae'],
        explanation: 'Built around 1450 for emperor Pachacuti, its dry-stone walls fit together so tightly a knife blade cannot slip between them.',
        hook: 'Machu Picchu crowns the Peruvian Andes.'
      },
      {
        id: 'wt_m_2', category: 'arts_lit', difficulty: 'medium',
        question: 'Which wooden-bar percussion instrument, deeper and warmer than a xylophone, originated in Central America and Africa?',
        answer: 'Marimba',
        distractors: ['Mandolin', 'Mbira', 'Melodica'],
        explanation: 'Resonator tubes beneath its rosewood or padauk bars give the marimba its rich, mellow hum.',
        hook: 'The marimba is the xylophone\'s warm, resonant cousin.'
      },
      {
        id: 'wt_m_3', category: 'science', difficulty: 'easy',
        question: 'Which seasonal prevailing wind brings torrential summer rains to South Asia and northern Australia?',
        answer: 'Monsoon',
        distractors: ['Mistral', 'Maestral', 'Microburst'],
        explanation: 'The word comes from Arabic "mawsim", meaning season — originally referring to the winds that guided Indian Ocean traders.',
        hook: 'Monsoon comes from the Arabic word for season.'
      },
      {
        id: 'wt_m_4', category: 'world_leaders', difficulty: 'medium',
        question: 'Which Portuguese navigator led the 1519 Spanish expedition that achieved the first circumnavigation of Earth?',
        answer: 'Magellan',
        distractors: ['Marco Polo', 'Mercator', 'Montezuma'],
        explanation: 'Ferdinand Magellan was killed in the Philippines in 1521; Juan Sebastian Elcano brought the surviving ship Victoria home.',
        hook: 'Magellan launched the first voyage around the globe.'
      },
      {
        id: 'wt_m_5', category: 'science', difficulty: 'medium',
        question: 'Which Russian chemist arranged the periodic table in 1869 and left bold gaps predicting undiscovered elements?',
        answer: 'Mendeleev',
        distractors: ['Maxwell', 'Mendel', 'Marconi'],
        explanation: 'Dmitri Mendeleev predicted the exact properties of gallium, scandium and germanium years before anyone isolated them.',
        hook: 'Mendeleev left blanks in his periodic table and nailed the predictions.'
      }
    ]
  },
  {
    id: 'mystery_aussie_rivers',
    kind: 'mystery',
    title: 'Australian rivers',
    blurb: 'Four clues from tennis, comics and wildlife flowing the same way.',
    questions: [
      {
        id: 'wt_mriv_1', category: 'science', difficulty: 'easy',
        question: 'Which long-necked waterbird appears in black on the state flag of Western Australia?',
        answer: 'Swan',
        distractors: ['Pelican', 'Ibis', 'Cormorant'],
        explanation: 'Before Europeans saw black swans in Western Australia in 1697, "black swan" was a Latin metaphor for the impossible.',
        hook: 'WA\'s emblem is the black swan.'
      },
      {
        id: 'wt_mriv_2', category: 'arts_lit', difficulty: 'medium',
        question: 'What is the surname of Wendy, John and Michael in J.M. Barrie\'s Peter Pan?',
        answer: 'Darling',
        distractors: ['Banks', 'Pevensie', 'March'],
        explanation: 'Peter Pan flies into the Darling children\'s Bloomsbury nursery to listen to Wendy\'s stories.',
        hook: 'Wendy Darling flew to Neverland.'
      },
      {
        id: 'wt_mriv_3', category: 'pop_culture', difficulty: 'easy',
        question: 'What is the English name of Tintin\'s faithful white wire fox terrier?',
        answer: 'Snowy',
        distractors: ['Milou', 'Gromit', 'Gnasher'],
        explanation: 'In Herge\'s original French comics he is called Milou, after Herge\'s first girlfriend Marie-Louise.',
        hook: 'Tintin and Snowy solve mysteries together.'
      },
      {
        id: 'wt_mriv_4', category: 'sports', difficulty: 'easy',
        question: 'What is the surname of the Scottish tennis star who ended Britain\'s 77-year wait for a Wimbledon men\'s singles champion in 2013?',
        answer: 'Murray',
        distractors: ['Henman', 'Rusedski', 'Norrie'],
        explanation: 'Andy Murray won Wimbledon twice, the US Open once, and back-to-back Olympic singles gold medals.',
        hook: 'Andy Murray broke Britain\'s 77-year Wimbledon drought.'
      },
      {
        id: 'wt_mriv_5', category: 'geography', difficulty: 'easy',
        question: 'What connects Swan, Darling, Snowy and Murray?',
        answer: 'Australian rivers',
        distractors: ['Sydney ferries', 'Australian mountain peaks', 'Snowfields in Victoria'],
        explanation: 'The Swan (WA), Darling (NSW), Snowy (NSW/VIC) and Murray (Australia\'s longest) are four major Australian rivers.',
        hook: 'Swan, Darling, Snowy and Murray all flow through Australia.'
      }
    ]
  }
];
