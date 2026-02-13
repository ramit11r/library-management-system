function SearchBar({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search books..."
      onChange={(e) => setSearch(e.target.value)}
      style={{ width: "100%", padding: "10px", margin: "15px 0" }}
    />
  );
}

export default SearchBar;
