import { useState } from "react";
import BookList from "./components/BookList";
import AddBookForm from "./components/AddBookForm";
import SearchBar from "./components/SearchBar";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "Atomic Habits", author: "James Clear" },
    { id: 2, title: "Deep Work", author: "Cal Newport" }
  ]);

  const [search, setSearch] = useState("");

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>📚 Library Management UI</h1>

      <SearchBar setSearch={setSearch} />
      <AddBookForm onAdd={addBook} />
      <BookList books={filteredBooks} onRemove={removeBook} />
    </div>
  );
}

export default App;
