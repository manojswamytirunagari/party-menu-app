import React from "react";
import DishCard from "./DishCard";

export default function DishList({
  dishes,
  onAddDish,
  onRemoveDish,
  selectedDishes,
  onViewIngredients,
}) {
  // group dishes by cuisine (e.g., Indian, Chinese, etc.)
  const grouped = dishes.reduce((acc, dish) => {
    const key = dish.cuisine || "Others";
    if (!acc[key]) acc[key] = [];
    acc[key].push(dish);
    return acc;
  }, {});

  return (
    <div className="dish-list">
      {Object.entries(grouped).map(([cuisine, group]) => (
        <div key={cuisine} className="cuisine-group">
          <h3 className="cuisine-heading">{cuisine}</h3>
          {group.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              onAddDish={onAddDish}
              onRemoveDish={onRemoveDish}
              isSelected={selectedDishes.includes(dish.id)}
              onViewIngredients={onViewIngredients}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
