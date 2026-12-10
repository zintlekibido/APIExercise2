const baseUrl = 'https://matthew-dean-brown.github.io/lifechoices_api';

async function runLibraryTasks() {
  // Fetch the data object (verify exact filename on LMS, e.g., /data.json)
  const response = await fetch(baseUrl);
  const data = await response.json();
  const { books, authors, loans } = data;

  // 1. Filter Fantasy books
  const fantasyBooks = books.filter((book) => book.genre === 'Fantasy');
  console.log('Fantasy books:', fantasyBooks);

  // 2. Sort books by rating, highest first (clone first so books isn't mutated)
  const sortedBooks = [...books].sort((a, b) => b.rating - a.rating);
  console.log('Books sorted by rating (highest first):', sortedBooks);

  // 3. First book published before 1950 (property is "year")
  const before1950 = books.find((book) => book.year < 1950);
  console.log('First book published before 1950:', before1950);

  // 4. Average number of pages, rounded to one decimal place
  const averagePages = books.reduce((sum, book) => sum + book.pages, 0) / books.length;
  console.log('Average number of pages:', Number(averagePages.toFixed(1)));

  // 5. Add authorName property to each book using authorId
  const booksWithAuthorNames = books.map((book) => {
    const author = authors.find((a) => a.id === book.authorId);
    return {
      ...book,
      authorName: author ? author.name : 'Unknown'
    };
  });
  console.log('Books with author names:', booksWithAuthorNames);

  // 6. Get author 6 and list the titles they wrote
  const author6 = authors.find((a) => a.id === 6);
  const titlesByAuthor6 = books
    .filter((book) => book.authorId === author6.id)
    .map((book) => book.title);
  console.log(`Books written by ${author6.name}:`, titlesByAuthor6);

  // 7. Find loans for memberId = 1 and log how many books they have borrowed
  const member1Loans = loans.filter((loan) => loan.memberId === 1);
  console.log(`Member with ID 1 has borrowed ${member1Loans.length} books.`);
}

runLibraryTasks();