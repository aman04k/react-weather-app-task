/* components/SearchBar.jsx */
const SearchBar = ({ city, setCity, onSearch }) => {
  return (
    <div className="input-group mb-3 w-50 mx-auto">
      <input
        type="text"
        className="form-control"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button className="btn btn-primary" onClick={onSearch}>
        Search
      </button>
    </div>
  );
};

export default SearchBar;
