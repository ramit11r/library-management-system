function BookCard({ book, onRemove }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "15px",
      borderRadius: "8px",
      marginBottom: "10px"
    }}>
      <h3>{book.title}</h3>
      <p>{book.author}</p>

      <button onClick={() => onRemove(book.id)}>
        Remove
      </button>
    </div>
  );
}

export default BookCard;
