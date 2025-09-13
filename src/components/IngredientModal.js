import React from "react";

export default function IngredientModal({ dish, onClose }) {
  if (!dish) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="bottom-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-image-wrap">
          <img src={dish.image || "https://placehold.co/600x300?text=Image"} alt={dish.name} className="sheet-image" />
        </div>

        <div className="sheet-content">
          <div className="sheet-header">
            <h2 className="sheet-title">{dish.name}</h2>
            <button className="sheet-remove" onClick={() => { /* optional remove handler */ }}>
              Remove
            </button>
          </div>

          <p className="sheet-sub">{dish.category?.name ?? ""} {dish.description}</p>

          <div className="ingredients-section">
            <h4>Ingredients</h4>
            <div className="ingredient-list">
              {dish.ingredients && dish.ingredients.length > 0 ? (
                dish.ingredients.map((ing, idx) => (
                  <div className="ingredient-row" key={idx}>
                    <div className="ingredient-name">{ing.name}</div>
                    <div className="ingredient-qty">{ing.quantity}</div>
                  </div>
                ))
              ) : (
                <div className="no-ingredients">No ingredients available</div>
              )}
            </div>
          </div>
        </div>

        <button className="sheet-close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
