function SearchBar({
  filters,
  categories,
  onFilterChange,
  onSearch,
  onReset,
  loading,
}) {
  return (
    <form className="card search-form" onSubmit={onSearch}>
      <div className="field-group">
        <label htmlFor="q">Search by product name</label>
        <input
          id="q"
          name="q"
          type="text"
          placeholder="e.g. chair, drill, headset"
          value={filters.q}
          onChange={onFilterChange}
        />
      </div>

      <div className="field-grid">
        <div className="field-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={filters.category}
            onChange={onFilterChange}
          >
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="minPrice">Minimum price</label>
          <input
            id="minPrice"
            name="minPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="0"
            value={filters.minPrice}
            onChange={onFilterChange}
          />
        </div>

        <div className="field-group">
          <label htmlFor="maxPrice">Maximum price</label>
          <input
            id="maxPrice"
            name="maxPrice"
            type="number"
            min="0"
            step="0.01"
            placeholder="1000"
            value={filters.maxPrice}
            onChange={onFilterChange}
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={onReset}
          disabled={loading}
        >
          Clear
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
