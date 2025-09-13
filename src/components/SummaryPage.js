import React from "react";

export default function Summary({ selectedDishes, allDishes, onBack }) {
  const chosen = allDishes.filter(d => selectedDishes.includes(d.id));

  return (
    <div className="summary-root">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2>Summary</h2>
      {chosen.length === 0 && <p>No dishes selected.</p>}

      {chosen.map(dish => (
        <div key={dish.id} className="summary-card">
          <img src={dish.image} alt={dish.name} />
          <div>
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
