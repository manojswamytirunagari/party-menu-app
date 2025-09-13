import React from "react";
import vegIcon from "../assets/veg.png";
import nonVegIcon from "../assets/nonveg.png";
import ingredientIcon from "../assets/ingredients.png";

export default function DishCard({
  dish,
  onAddDish,
  onRemoveDish,
  isSelected,
  onViewIngredients,
}) {
  return (
    <div className={`dish-row ${isSelected ? "selected" : ""}`}>
      <div className="dish-left">
        <div className="dish-title-row">
          <h3 className="dish-title">{dish.name}</h3>
          {/* Veg / Non-Veg icon */}
          <span className="dish-type">
            <img
              src={dish.type === "VEG" ? vegIcon : nonVegIcon}
              alt={dish.type}
              className="icon-small"
            />
          </span>
        </div>

        <p className="dish-desc">
          {dish.description?.length > 120
            ? dish.description.slice(0, 120) + "..."
            : dish.description}
          {dish.description && dish.description.length > 120 && (
            <span className="read-more"> Read more</span>
          )}
        </p>

        {/* Ingredient icon */}
        <button
          className="ingredient-link"
          onClick={() => onViewIngredients(dish)}
        >
          <img
            src={ingredientIcon}
            alt="Ingredients"
            className="icon-small"
          />{" "}
          Ingredients
        </button>
      </div>

      <div className="dish-right">
        <div className="image-wrap">
          <img
            src={dish.image || "https://placehold.co/120x120?text=No+Image"}
            alt={dish.name}
            className="dish-image"
          />
        </div>

        <div className="action-wrap">
          {isSelected ? (
            <button
              className="btn remove-btn"
              onClick={() => onRemoveDish(dish.id)}
            >
              Remove
            </button>
          ) : (
            <button
              className="btn add-btn"
              onClick={() => onAddDish(dish.id)}
            >
              Add +
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
