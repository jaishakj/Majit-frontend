import "./FilterBar.css";

export default function FilterBar({
  search,
  onSearchChange,
  filters,
  onFilterChange,
  sortOptions,
  sortValue,
  onSortChange,
  showGenderFilter = false,
}) {
  return (
    <div className="filter-bar glass-panel">
      <div className="filter-bar-search">
        <SearchGlyph />
        <input
          type="search"
          placeholder="Search by name or city"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search"
        />
      </div>

      <div className="filter-bar-controls">
        {showGenderFilter && (
          <select
            value={filters.gender ?? ""}
            onChange={(e) => onFilterChange({ ...filters, gender: e.target.value || undefined })}
            aria-label="Filter by gender"
          >
            <option value="">Any gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        )}

        <input
          type="number"
          min="18"
          placeholder="Min age"
          value={filters.min_age ?? ""}
          onChange={(e) => onFilterChange({ ...filters, min_age: e.target.value ? Number(e.target.value) : undefined })}
          aria-label="Minimum age"
          className="filter-bar-number"
        />
        <input
          type="number"
          min="18"
          placeholder="Max age"
          value={filters.max_age ?? ""}
          onChange={(e) => onFilterChange({ ...filters, max_age: e.target.value ? Number(e.target.value) : undefined })}
          aria-label="Maximum age"
          className="filter-bar-number"
        />

        <input
          type="text"
          placeholder="City"
          value={filters.city ?? ""}
          onChange={(e) => onFilterChange({ ...filters, city: e.target.value || undefined })}
          aria-label="Filter by city"
          className="filter-bar-text"
        />

        <input
          type="text"
          placeholder="Interest"
          value={filters.interest ?? ""}
          onChange={(e) => onFilterChange({ ...filters, interest: e.target.value || undefined })}
          aria-label="Filter by interest"
          className="filter-bar-text"
        />

        <input
          type="text"
          placeholder="Skill"
          value={filters.skill ?? ""}
          onChange={(e) => onFilterChange({ ...filters, skill: e.target.value || undefined })}
          aria-label="Filter by skill"
          className="filter-bar-text"
        />

        {sortOptions && (
          <select value={sortValue} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort by">
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                Sort: {opt.label}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}

function SearchGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
