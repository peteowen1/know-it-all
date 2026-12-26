// Curated Good Weekend / Saturday Quiz Time categories for Obscure-est,
// Odd one out and Missing link, plus an artist denylist to keep low-quality or
// problematic US chart filler out of music rounds.
//
// Family prefixes (`club-`, `elem-`, `myth-`, `books-`) are deliberately
// surface-matched so Odd one out pairs siblings cleanly (e.g. 3 AFL clubs + 1
// NRL club; 3 noble gases + 1 halogen; 3 Greek gods + 1 Norse god; 3 Dickens
// novels + 1 Austen novel).

export const ARTIST_DENYLIST = new Set([
  'r. kelly',
  'chris brown',
  'puff daddy',
  'diddy',
  'p. diddy',
  'sean combs',
  'pitbull',
  't-pain',
  'flo rida',
  'akon',
  'jason derulo',
  'tyga',
  'chris janson',
  'macklemore & ryan lewis'
]);

// Helper: ordered list from most famous (top) to rarest (bottom).
const ranked = (items) =>
  items.map((item, i) => {
    const [text, accept = []] = Array.isArray(item) ? item : [item, []];
    return { text, accept, fame: items.length - i };
  });

export const CURATED_OBSCURE = [
  // ------------------------------------------------------------------ clubs
  {
    id: 'club-afl',
    prompt: 'An AFL club',
    kind: 'sport',
    answers: ranked([
      ['Collingwood', ['Collingwood Magpies', 'Magpies']],
      ['Essendon', ['Essendon Bombers', 'Bombers']],
      ['Carlton', ['Carlton Blues', 'Blues']],
      ['Richmond', ['Richmond Tigers', 'Tigers']],
      ['Geelong', ['Geelong Cats', 'Cats']],
      ['Sydney Swans', ['Swans']],
      ['Hawthorn', ['Hawthorn Hawks', 'Hawks']],
      ['West Coast Eagles', ['West Coast', 'Eagles']],
      ['Brisbane Lions', ['Lions']],
      ['Melbourne', ['Melbourne Demons', 'Demons']],
      ['Adelaide Crows', ['Adelaide', 'Crows']],
      ['St Kilda', ['St Kilda Saints', 'Saints']],
      ['Western Bulldogs', ['Footscray', 'Bulldogs']],
      ['Port Adelaide', ['Port Adelaide Power', 'Power']],
      ['Fremantle', ['Fremantle Dockers', 'Dockers']],
      ['North Melbourne', ['Kangaroos', 'North']],
      ['Gold Coast Suns', ['Gold Coast', 'Suns']],
      ['Greater Western Sydney', ['GWS Giants', 'GWS', 'Giants']]
    ])
  },
  {
    id: 'club-nrl',
    prompt: 'An NRL club',
    kind: 'sport',
    answers: ranked([
      ['Brisbane Broncos', ['Broncos']],
      ['Melbourne Storm', ['Storm']],
      ['South Sydney Rabbitohs', ['South Sydney', 'Rabbitohs']],
      ['Penrith Panthers', ['Penrith', 'Panthers']],
      ['Sydney Roosters', ['Roosters']],
      ['Parramatta Eels', ['Parramatta', 'Eels']],
      ['Canterbury-Bankstown Bulldogs', ['Canterbury Bulldogs']],
      ['Manly Warringah Sea Eagles', ['Manly', 'Sea Eagles']],
      ['St George Illawarra Dragons', ['St George', 'Dragons']],
      ['Cronulla-Sutherland Sharks', ['Cronulla', 'Sharks']],
      ['Newcastle Knights', ['Newcastle', 'Knights']],
      ['Canberra Raiders', ['Canberra', 'Raiders']],
      ['New Zealand Warriors', ['Warriors']],
      ['North Queensland Cowboys', ['North Queensland', 'Cowboys']],
      ['Wests Tigers', ['Wests']],
      ['Gold Coast Titans', ['Titans']],
      ['Dolphins', ['Redcliffe Dolphins']]
    ])
  },
  // --------------------------------------------------------------- elements
  {
    id: 'elem-noble',
    prompt: 'A noble gas on the periodic table',
    kind: 'science',
    answers: ranked(['Helium', 'Neon', 'Argon', 'Krypton', 'Xenon', 'Radon', 'Oganesson'])
  },
  {
    id: 'elem-alkali',
    prompt: 'An alkali metal on the periodic table',
    kind: 'science',
    answers: ranked(['Sodium', 'Potassium', 'Lithium', 'Caesium', 'Rubidium', 'Francium'])
  },
  {
    id: 'elem-halogen',
    prompt: 'A halogen on the periodic table',
    kind: 'science',
    answers: ranked(['Chlorine', 'Fluorine', 'Iodine', 'Bromine', 'Astatine', 'Tennessine'])
  },
  {
    id: 'elem-transition',
    prompt: 'A transition metal on the periodic table',
    kind: 'science',
    answers: ranked(['Gold', 'Silver', 'Iron', 'Copper', 'Mercury', 'Platinum', 'Titanium', 'Zinc', 'Nickel', 'Cobalt', 'Tungsten', 'Chromium'])
  },
  // -------------------------------------------------------------- mythology
  {
    id: 'myth-greek',
    prompt: 'A deity from Greek mythology',
    kind: 'myth',
    answers: ranked(['Zeus', 'Athena', 'Apollo', 'Poseidon', 'Aphrodite', 'Ares', 'Hermes', 'Hades', 'Hera', 'Artemis', 'Dionysus', 'Hephaestus', 'Demeter', 'Persephone'])
  },
  {
    id: 'myth-norse',
    prompt: 'A figure from Norse mythology',
    kind: 'myth',
    answers: ranked(['Thor', 'Odin', 'Loki', 'Freya', 'Frigg', 'Heimdall', 'Baldr', 'Tyr', 'Hel', 'Fenrir', 'Freyr', 'Idunn'])
  },
  {
    id: 'myth-egypt',
    prompt: 'A deity from Egyptian mythology',
    kind: 'myth',
    answers: ranked(['Ra', 'Anubis', 'Osiris', 'Isis', 'Horus', 'Bastet', 'Thoth', 'Set', 'Hathor', 'Sekhmet', 'Sobek', 'Ptah'])
  },
  // ------------------------------------------------------------- literature
  {
    id: 'books-shakespeare',
    prompt: 'A play by William Shakespeare',
    kind: 'culture',
    answers: ranked([
      'Hamlet', 'Macbeth', 'Romeo and Juliet', 'Othello', 'King Lear',
      'A Midsummer Night\'s Dream', 'The Tempest', 'Julius Caesar', 'Twelfth Night',
      'The Merchant of Venice', 'Much Ado About Nothing', 'Richard III',
      'The Taming of the Shrew', 'As You Like It', 'The Winter\'s Tale', 'Coriolanus'
    ])
  },
  {
    id: 'books-dickens',
    prompt: 'A novel by Charles Dickens',
    kind: 'culture',
    answers: ranked([
      'Oliver Twist', 'Great Expectations', 'A Tale of Two Cities', 'David Copperfield',
      'Bleak House', 'Hard Times', 'Nicholas Nickleby', 'The Pickwick Papers',
      'Little Dorrit', 'Our Mutual Friend', 'The Old Curiosity Shop', 'Martin Chuzzlewit'
    ])
  },
  {
    id: 'books-austen',
    prompt: 'A novel by Jane Austen',
    kind: 'culture',
    answers: ranked([
      'Pride and Prejudice', 'Sense and Sensibility', 'Emma',
      'Persuasion', 'Mansfield Park', 'Northanger Abbey'
    ])
  }
];
