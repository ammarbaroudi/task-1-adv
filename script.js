class Book {
  #title;
  #author;
  #category;
  #isAvailable;

  constructor(title, author, category, isAvailable = true) {
    this.#title = title;
    this.#author = author;
    this.#category = category;
    this.#isAvailable = isAvailable;
  }

  getTitle() {
    return this.#title;
  }
  getAuthor() {
    return this.#author;
  }
  getCategory() {
    return this.#category;
  }
  isAvailable() {
    return this.#isAvailable;
  }

  toggleAvailability() {
    this.#isAvailable = !this.#isAvailable;
  }

  displayInfo() {
    return `${this.#title} - ${this.#author} (${this.#category})`;
  }
}

class ReferenceBook extends Book {
  #locationCode;

  constructor(title, author, category, isAvailable = true, locationCode = "") {
    super(title, author, category, isAvailable);
    this.#locationCode = locationCode;
  }

  getLocationCode() {
    return this.#locationCode;
  }

  displayInfo() {
    return super.displayInfo() + `[Location: ${this.#locationCode}]`;
  }
}

class Library {
  #books = [];

  addBook(book) {
    this.#books.push(book);
  }

  removeBook(title, author) {
    this.#books = this.#books.filter(
      (b) => !(b.getTitle() === title && b.getAuthor() === author)
    );
  }

  searchBooks(query) {
    query = query.toLowerCase();
    return this.#books.filter(
      (b) =>
        b.getTitle().toLowerCase().includes(query) ||
        b.getAuthor().toLowerCase().includes(query)
    );
  }

  filterByCategory(category) {
    if (category === "All") return this.#books;
    return this.#books.filter((b) => b.getCategory() === category);
  }

  toggleAvailability(title, author) {
    const book = this.#books.find(
      (b) => b.getTitle() === title && b.getAuthor() === author
    );
    if (book) book.toggleAvailability();
  }

  getCategories() {
    return ["All", ...new Set(this.#books.map((b) => b.getCategory()))];
  }

  getAllBooks() {
    return this.#books;
  }
}

const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const booksContainer = document.getElementById("booksContainer");
const addBookForm = document.getElementById("addBookForm");
const isReferenceCheckbox = document.getElementById("isReference");
const locationCodeInput = document.getElementById("locationCode");
const clearBtn = document.getElementById("clearBtn");

const library = new Library();

// Books for example
library.addBook(new Book("Learning Python", "Mark Lutz", "Programming"));
library.addBook(
  new Book("JavaScript: The Good Parts", "Douglas Crockford", "Programming")
);
library.addBook(
  new ReferenceBook(
    "Artificial Intelligence: A Modern Approach",
    "Russell & Norvig",
    "Reference",
    true,
    "AI-402"
  )
);
library.addBook(
  new Book("Clean Code", "Robert C. Martin", "Programming", true)
);
library.addBook(new Book("Harry Potter", "J.K. Rowling", "Fantasy", false));

function updateCategories() {
  categorySelect.innerHTML = "";

  library.getCategories().forEach((c) => {
    const option = document.createElement("option");
    option.value = c;
    option.textContent = c;
    categorySelect.appendChild(option);
  });
}

function createBookCard(book) {
  const div = document.createElement("div");
  div.className = "book-card";

  const info = document.createElement("p");
  info.textContent = book.displayInfo();
  div.appendChild(info);

  const availablestatus = document.createElement("span");
  availablestatus.className =
    "availablestatus is " + (book.isAvailable() ? "available" : "unavailable");
  availablestatus.textContent = book.isAvailable()
    ? "Available"
    : "Not Available";
  div.appendChild(availablestatus);

  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "Toggle Status";
  toggleBtn.onclick = () => {
    library.toggleAvailability(book.getTitle(), book.getAuthor());
    Show();
  };
  div.appendChild(toggleBtn);

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.onclick = () => {
    library.removeBook(book.getTitle(), book.getAuthor());
    Show();
  };
  div.appendChild(removeBtn);

  return div;
}

function Show() {
  let books = library.searchBooks(searchInput.value);
  books = books.filter((b) => {
    if (categorySelect.value === "All") return true;
    return b.getCategory() === categorySelect.value;
  });

  booksContainer.innerHTML = "";
  if (books.length === 0) {
    booksContainer.textContent = "No books found";
  } else {
    books.forEach((b) => booksContainer.appendChild(createBookCard(b)));
  }

  updateCategories();
}

function Show() {
  let books = library.searchBooks(searchInput.value);

  books = library
    .filterByCategory(categorySelect.value)
    .filter((b) => books.includes(b));

  booksContainer.innerHTML = "";
  if (books.length === 0) {
    booksContainer.textContent = "No books found";
  } else {
    books.forEach((b) => booksContainer.appendChild(createBookCard(b)));
  }
  updateCategories();
}

searchInput.oninput = Show;
categorySelect.onchange = Show;
clearBtn.onclick = () => {
  searchInput.value = "";
  categorySelect.value = "All";
  Show();
};

isReferenceCheckbox.onchange = () => {
  locationCodeInput.style.display = isReferenceCheckbox.checked
    ? "inline-block"
    : "none";
};

addBookForm.onsubmit = (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;
  const Availablity = document.getElementById("isAvailable").checked;
  const isRef = isReferenceCheckbox.checked;
  const location = locationCodeInput.value;

  let book;
  if (isRef) {
    book = new ReferenceBook(title, author, category, Availablity, location);
  } else {
    book = new Book(title, author, category, Availablity);
  }
  library.addBook(book);

  addBookForm.reset();
  locationCodeInput.style.display = "none";
  Show();
};
Show();
