// src/App.js
import React, { useState, useMemo } from "react";
import { dishes as allDishes } from "./data/mockDishes";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import IngredientModal from "./components/IngredientModal";
import "./components/Summary.css";
import "./App.css";

const CATEGORIES = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

function App() {
  // page: "menu" or "summary"
  const [page, setPage] = useState("menu");

  // menu state
  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);

  // Filtering logic
  const filteredDishes = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return allDishes.filter((d) => {
      if (d.mealType !== selectedCategory) return false;
      if (term && !d.name.toLowerCase().includes(term)) return false;
      if (vegOnly && !nonVegOnly) return d.type === "VEG";
      if (!vegOnly && nonVegOnly) return d.type === "NON-VEG";
      return true;
    });
  }, [selectedCategory, searchTerm, vegOnly, nonVegOnly]);

  // Add / Remove dishes
  function onAddDish(id) {
    setSelectedDishes((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }
  function onRemoveDish(id) {
    setSelectedDishes((prev) => prev.filter((x) => x !== id));
  }

  // Ingredient modal
  function onViewIngredients(dish) {
    setCurrentDish(dish);
    setIsModalOpen(true);
  }

  // Count per category (selected)
  const countsByCategory = useMemo(() => {
    const map = {};
    CATEGORIES.forEach((cat) => {
      map[cat] = allDishes.filter(
        (d) => d.mealType === cat && selectedDishes.includes(d.id)
      ).length;
    });
    return map;
  }, [selectedDishes]);

  // Summary component (inline) — displays selected dishes grouped by mealType
  function Summary({ onBack }) {
    const chosen = allDishes.filter((d) => selectedDishes.includes(d.id));
    // group by mealType preserving CATEGORIES order
    const grouped = CATEGORIES.map((cat) => ({
      category: cat,
      items: chosen.filter((d) => d.mealType === cat),
    }));

    return (
      <div className="summary-root">
        <div className="summary-header">
          <button className="icon-btn back-btn" onClick={onBack}>←</button>
          <h2>Summary</h2>
        </div>

        <div className="summary-content">
          {chosen.length === 0 && <p>No dishes selected.</p>}

          {grouped.map(({ category, items }) =>
            items.length > 0 ? (
              <div className="summary-group" key={category}>
                <div className="summary-group-header">
                  <h3>{category}</h3>
                  <span className="summary-count">{items.length}</span>
                </div>

                <div className="summary-cards">
                  {items.map((dish) => (
                    <div className="summary-card" key={dish.id}>
                      <div className="summary-card-left">
                        <h4 className="summary-dish-name">{dish.name}</h4>
                        <p className="summary-dish-desc">
                          {dish.description?.length > 100
                            ? dish.description.slice(0, 100) + "..."
                            : dish.description}
                        </p>
                      </div>
                      <div className="summary-card-right">
                        <img
                          src={dish.image || "https://placehold.co/120x120?text=No+Image"}
                          alt={dish.name}
                          className="summary-dish-img"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null
          )}
        </div>

        <div className="summary-footer">
          <div className="summary-footer-left">
            <div>Total selected</div>
            <div className="summary-total-count">{selectedDishes.length}</div>
          </div>
          <div>
            <button
              className="continue-btn"
              onClick={() => {
                // Here you could proceed further (submit, navigate, etc.)
                alert("Continue pressed — implement next step if required.");
              }}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {page === "menu" && (
        <>
          <h1>Party Menu</h1>

          <Filters
            categories={CATEGORIES}
            activeCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            vegOnly={vegOnly}
            nonVegOnly={nonVegOnly}
            onVegOnlyChange={setVegOnly}
            onNonVegOnlyChange={setNonVegOnly}
            countsByCategory={countsByCategory}
          />

          <DishList
            dishes={filteredDishes}
            onAddDish={onAddDish}
            onRemoveDish={onRemoveDish}
            selectedDishes={selectedDishes}
            onViewIngredients={onViewIngredients}
          />

          {/* Footer summary on menu page */}
          <div className="footer-summary">
            <div className="total">
              Total selected: {selectedDishes.length}
            </div>
            <button
              className="continue-btn"
              onClick={() => setPage("summary")}
            >
              Continue
            </button>
          </div>

          {/* Ingredient modal (bottom sheet) */}
          {isModalOpen && (
            <IngredientModal
              dish={currentDish}
              onClose={() => setIsModalOpen(false)}
            />
          )}
        </>
      )}

      {page === "summary" && (
        <Summary onBack={() => setPage("menu")} />
      )}
    </div>
  );
}

export default App;
