function FilterBar({ onSearch, onFilter }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search item..."
        onChange={(e) => onSearch(e.target.value)}
      />

      <select onChange={(e) => onFilter(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Beverages">Beverages</option>
        <option value="Food">Food</option>
        <option value="Personal Care">Personal Care</option>
      </select>
    </div>
  );
}

export default FilterBar;
