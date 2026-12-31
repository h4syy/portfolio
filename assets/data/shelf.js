// Book shelf. Profile/work now lives in ./profile.js.
// status: 'reading' | 'read' | 'want'. Add rating (1–5)/review/finished when you like.
// isbn (optional) fetches the cover from Open Library; omit it and the card shows a monogram.
export const shelf = [
  // currently reading
  { title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', isbn: '9781449373320', status: 'reading', tags: ['distributed-systems','databases','engineering'] },
  { title: 'Project Hail Mary', author: 'Andy Weir', isbn: '9780593135204', status: 'reading', tags: ['fiction','sci-fi','space'] },
  { title: 'Co-Intelligence', author: 'Ethan Mollick', isbn: '9780593716717', status: 'reading', tags: ['ai','technology','work'] },
  { title: 'Homo Deus', author: 'Yuval Noah Harari', isbn: '9780062464316', status: 'reading', tags: ['history','future','society'] },
  { title: 'Eat That Frog', author: 'Brian Tracy', isbn: '9781626569416', status: 'reading', tags: ['productivity','self-help'] },
  { title: 'High Output Management', author: 'Andrew S. Grove', isbn: '9780679762881', status: 'reading', tags: ['management','business'] },
  { title: 'Leaders Eat Last', author: 'Simon Sinek', isbn: '9781591848011', status: 'reading', tags: ['leadership','management'] },
  { title: 'The Trial', author: 'Franz Kafka', isbn: '9780805209990', status: 'reading', tags: ['fiction','classic','existentialism'] },
  { title: 'Notes from the Underground', author: 'Fyodor Dostoevsky', isbn: '9789362140968', status: 'reading', tags: ['fiction','classic','philosophy'] },
  // finished
  { title: 'Norwegian Wood', author: 'Haruki Murakami', isbn: '9780375704024', status: 'read', tags: ['fiction','literary'] },
  { title: 'The Metamorphosis', author: 'Franz Kafka', isbn: '9780486290300', status: 'read', tags: ['fiction','classic','existentialism'] },
  { title: 'Meditations', author: 'Marcus Aurelius', isbn: '9780140449334', status: 'read', tags: ['philosophy','stoicism'] },
  { title: 'Black Hole Survival Guide', author: 'Janna Levin', isbn: '9781984899798', status: 'read', tags: ['space','physics','science'] },
  { title: 'The Grand Design', author: 'Stephen Hawking', isbn: '9780553805376', status: 'read', tags: ['physics','cosmology','science'] },
  { title: 'Atomic Habits', author: 'James Clear', isbn: '9780735211292', status: 'read', tags: ['productivity','habits','self-help'] },
  { title: 'The Art of War', author: 'Sun Tzu', isbn: '9780140439199', status: 'read', tags: ['strategy','philosophy'] },
  { title: 'Sapiens', author: 'Yuval Noah Harari', isbn: '9780062316097', status: 'read', tags: ['history','society'] },
  { title: 'Ikigai', author: 'Héctor García', isbn: '9780143130727', status: 'read', tags: ['philosophy','life','self-help'] },
  { title: 'The 48 Laws of Power', author: 'Robert Greene', isbn: '9780140280197', status: 'read', tags: ['strategy','power','psychology'] },
  { title: 'The Personal MBA', author: 'Josh Kaufman', isbn: '9780670919536', status: 'read', tags: ['business','self-help'] },
  { title: 'Black Holes', author: 'Brian Cox & Jeff Forshaw', isbn: '9780008390648', status: 'read', tags: ['physics','cosmology','science'] },
  { title: 'To Infinity and Beyond', author: 'Neil deGrasse Tyson', isbn: '9781426223303', status: 'read', tags: ['space','cosmology','science'] },
  { title: 'Infinite Cosmos', author: 'Ethan Siegel', isbn: '9781426223822', status: 'read', tags: ['space','cosmology','science'] },
  // on the bookshelf (unread)
  { title: 'The Subtle Art of Not Giving a F*ck', author: 'Mark Manson', isbn: '9780062457714', status: 'want', tags: ['self-help','philosophy'] },
  { title: 'Black Holes and Baby Universes', author: 'Stephen Hawking', isbn: '9780553374117', status: 'want', tags: ['physics','cosmology','essays'] },
  { title: 'The Art of Seduction', author: 'Robert Greene', isbn: '9780142001196', status: 'want', tags: ['psychology','strategy'] },
  { title: 'The Theory of Everything', author: 'Stephen Hawking', isbn: '9788179925911', status: 'want', tags: ['physics','cosmology','science'] },
  { title: 'The Greatest Speeches of Abraham Lincoln', author: 'Maureen Harrison & Steve Gilbert (eds.)', isbn: '9788184958515', status: 'want', tags: ['history','speeches','politics'] },
];
