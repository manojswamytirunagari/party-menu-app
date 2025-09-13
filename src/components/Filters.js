import React from "react";
import vegIcon from "../assets/veg.png";
import nonVegIcon from "../assets/nonveg.png";
import search from "../assets/search.png";

export default function Filters({
  categories,
  activeCategory,
  onCategoryChange,
  countsByCategory,
  searchTerm,
  onSearchChange,
  vegOnly,
  nonVegOnly,
  onVegOnlyChange,
  onNonVegOnlyChange,
}) {
  return (
    <div className="filters-root">
      {/* Top search bar */}
      <div className="top-search">
        <button className="icon-btn back-btn" aria-label="back">‹</button>
        <input
          className="search-input"
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search dish for your party..."
        />
        <button className="icon-btn search-btn" aria-label="search"><img src={search} alt="searchicon" /></button>
      </div>

      {/* Category tabs */}
      <div className="category-row">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-pill ${activeCategory === cat ? "active" : ""}`}
            onClick={() => onCategoryChange(cat)}
          >
            <span className="pill-label">{cat}</span>
            <span className="pill-count">{countsByCategory?.[cat] ?? 0}</span>
          </button>
        ))}
      </div>

      {/* Selected + Veg / NonVeg toggle */}
      <div className="selected-toggle-row">
        <div className="selected-text">
          {activeCategory} Selected ({countsByCategory?.[activeCategory] ?? 0})
        </div>
        <div className="switches">
          <button
            className={`switch-pill ${vegOnly ? "on" : ""}`}
            onClick={() => onVegOnlyChange(!vegOnly)}
            aria-pressed={vegOnly}
          >
            <img src={vegIcon} alt="Veg" />
          </button>
          <button
            className={`switch-pill ${nonVegOnly ? "on" : ""}`}
            onClick={() => onNonVegOnlyChange(!nonVegOnly)}
            aria-pressed={nonVegOnly}
          >
            <img src={nonVegIcon} alt="Non Veg" />
          </button>
        </div>
      </div>
    </div>
  );
}
