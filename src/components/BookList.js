import BookCard from "./BookCard";

function BookList({ books, onRemove }) {
  if (books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      {books.map(book => (
        <BookCard key={book.id} book={book} onRemove={onRemove} />
      ))}
    </div>
  );
}

export default BookList;
