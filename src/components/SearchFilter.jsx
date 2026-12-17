import { useRef } from "react";

const REGIONS = [
  { label: "All Region", value: "all" },
  { label: "Africa", value: "africa" },
  { label: "Americas", value: "americas" },
  { label: "Asia", value: "asia" },
  { label: "Europe", value: "europe" },
  { label: "Oceania", value: "oceania" },
  { label: "Antarctic", value: "antarctic" },
];

const fromRegion = (region) => (region === "all" ? "all" : `region/${region}`);
const fromName = (name) => (name === "" ? "all" : `name/${name}`);

function SearchFilter({ setSearchType }) {
  const popoverRef = useRef(null);

  const handleSearch = (event) => setSearchType(fromName(event.target.value.trim()));

  const handleRegionPick = (event) => {
    popoverRef.current?.hidePopover();
    setSearchType(fromRegion(event.currentTarget.dataset.region));
  };

  return (
    <div className="grid-container-search-filter">
      <div className="search-container">
        <span className="search-icon material-icons">search</span>
        <input
          type="text"
          id="search-bar"
          className="search-bar"
          placeholder="Search for a country..."
          onChange={handleSearch}
        />
      </div>

      <div className="filter">
        <button className="filter-btn" popoverTarget="region-popover" popoverTargetAction="toggle">
          <span>Filter by Region</span>
          <span className="material-icons">expand_more</span>
        </button>

        <div popover="auto" id="region-popover" ref={popoverRef} className="filter-items">
          {REGIONS.map(({ label, value }) => (
            <button
              key={value}
              className="filter-item"
              data-region={label}
              onClick={handleRegionPick}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchFilter;
