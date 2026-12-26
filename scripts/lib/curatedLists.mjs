// Curated chronological office-holder lists appended to src/data/lists.json
// alongside the Wikidata-fetched lists (auPM, usPres, ukPM). Every row uses a
// full two-word+ name in date order and runs through finishAccepts() so no
// answer can match two different people.

import { finishAccepts } from './listAccept.mjs';

const makeTerms = (rows) =>
  finishAccepts(
    rows.map(([number, from, to, name, extra = []]) => ({
      number,
      from,
      to,
      name,
      accept: [...new Set([name, name.split(' ').at(-1), ...extra].filter(Boolean))]
    }))
  );

export const CURATED_LISTS = {
  ukMonarch: {
    title: 'English & British monarchs (since 1485)',
    terms: makeTerms([
      [null, 1485, 1509, 'Henry VII', ['Henry Tudor']],
      [null, 1509, 1547, 'Henry VIII'],
      [null, 1547, 1553, 'Edward VI'],
      [null, 1553, 1558, 'Mary I', ['Bloody Mary']],
      [null, 1558, 1603, 'Elizabeth I'],
      [null, 1603, 1625, 'James I', ['James VI']],
      [null, 1625, 1649, 'Charles I'],
      [null, 1660, 1685, 'Charles II'],
      [null, 1685, 1688, 'James II', ['James VII']],
      [null, 1689, 1702, 'William III', ['William and Mary', 'William of Orange']],
      [null, 1702, 1714, 'Queen Anne', ['Anne']],
      [null, 1714, 1727, 'George I'],
      [null, 1727, 1760, 'George II'],
      [null, 1760, 1820, 'George III'],
      [null, 1820, 1830, 'George IV'],
      [null, 1830, 1837, 'William IV'],
      [null, 1837, 1901, 'Queen Victoria', ['Victoria']],
      [null, 1901, 1910, 'Edward VII'],
      [null, 1910, 1936, 'George V'],
      [null, 1936, 1936, 'Edward VIII'],
      [null, 1936, 1952, 'George VI'],
      [null, 1952, 2022, 'Elizabeth II'],
      [null, 2022, null, 'Charles III']
    ])
  },
  nzPM: {
    title: 'New Zealand prime ministers (since 1945)',
    terms: makeTerms([
      [24, 1940, 1949, 'Peter Fraser'],
      [25, 1949, 1957, 'Sidney Holland'],
      [26, 1957, 1957, 'Keith Holyoake'],
      [27, 1957, 1960, 'Walter Nash'],
      [26, 1960, 1972, 'Keith Holyoake'],
      [28, 1972, 1972, 'Jack Marshall', ['John Marshall']],
      [29, 1972, 1974, 'Norman Kirk'],
      [30, 1974, 1975, 'Bill Rowling', ['Wallace Rowling']],
      [31, 1975, 1984, 'Robert Muldoon', ['Rob Muldoon']],
      [32, 1984, 1989, 'David Lange'],
      [33, 1989, 1990, 'Geoffrey Palmer'],
      [34, 1990, 1990, 'Mike Moore'],
      [35, 1990, 1997, 'Jim Bolger'],
      [36, 1997, 1999, 'Jenny Shipley'],
      [37, 1999, 2008, 'Helen Clark'],
      [38, 2008, 2016, 'John Key'],
      [39, 2016, 2017, 'Bill English'],
      [40, 2017, 2023, 'Jacinda Ardern'],
      [41, 2023, 2023, 'Chris Hipkins'],
      [42, 2023, null, 'Christopher Luxon', ['Chris Luxon']]
    ])
  },
  auGG: {
    title: 'Australian Governors-General (since 1965)',
    terms: makeTerms([
      [16, 1965, 1969, 'Richard Casey', ['Lord Casey']],
      [17, 1969, 1974, 'Paul Hasluck'],
      [18, 1974, 1977, 'John Kerr'],
      [19, 1977, 1982, 'Zelman Cowen'],
      [20, 1982, 1989, 'Ninian Stephen'],
      [21, 1989, 1996, 'Bill Hayden'],
      [22, 1996, 2001, 'William Deane'],
      [23, 2001, 2003, 'Peter Hollingworth'],
      [24, 2003, 2008, 'Michael Jeffery'],
      [25, 2008, 2014, 'Quentin Bryce'],
      [26, 2014, 2019, 'Peter Cosgrove'],
      [27, 2019, 2024, 'David Hurley'],
      [28, 2024, null, 'Sam Mostyn', ['Samantha Mostyn']]
    ])
  },
  unSG: {
    title: 'UN Secretaries-General',
    terms: makeTerms([
      [1, 1946, 1952, 'Trygve Lie'],
      [2, 1953, 1961, 'Dag Hammarskjöld', ['Dag Hammarskjold', 'Hammarskjold']],
      [3, 1961, 1971, 'U Thant'],
      [4, 1972, 1981, 'Kurt Waldheim'],
      [5, 1982, 1991, 'Javier Pérez de Cuéllar', ['Javier Perez de Cuellar', 'Perez de Cuellar']],
      [6, 1992, 1996, 'Boutros Boutros-Ghali', ['Boutros-Ghali', 'Ghali']],
      [7, 1997, 2006, 'Kofi Annan'],
      [8, 2007, 2016, 'Ban Ki-moon', ['Ban']],
      [9, 2017, 2026, 'António Guterres', ['Antonio Guterres']]
    ])
  }
};
