import { useEffect, useState } from "react";

function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 500);

    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <div className="d-flex justify-content-end mb-3">
      <div className="search-wrapper">
        <input
          type="text"
          className="form-control search-input"
          placeholder="Search product by name..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </div>
  );
}

export default SearchBar;
