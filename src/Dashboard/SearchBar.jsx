const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="mb-8">
      <input
        type="text"
        placeholder="Search symptom (e.g., cold, fever)..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
      />
    </div>
  );
};

export default SearchBar;