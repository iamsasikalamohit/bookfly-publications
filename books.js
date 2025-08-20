const books = [
  {
    title: "Book Title 1",
    author: "Author Name",
    description: "A short description of Book 1 goes here.",
    image: "images/book1.jpg"
  },
  {
    title: "Book Title 2",
    author: "Author Name",
    description: "A short description of Book 2 goes here.",
    image: "images/book2.jpg"
  },
  {
    title: "Book Title 3",
    author: "Author Name",
    description: "A short description of Book 3 goes here.",
    image: "images/book3.jpg"
  },
  // Add remaining books here (up to 12)
];

const bookList = document.getElementById("book-list");

books.forEach(book => {
  const bookDiv = document.createElement("div");
  bookDiv.classList.add("book");
  bookDiv.innerHTML = `
    <img src="${book.image}" alt="${book.title}">
    <h3>${book.title}</h3>
    <p><strong>Author:</strong> ${book.author}</p>
    <p>${book.description}</p>
  `;
  bookList.appendChild(bookDiv);
});
