import React from 'react';
import './MealCard.css';

function MealCard({ meal, onClick }) {
  return (
    <div className="meal-card" onClick={onClick}>
      {meal.strMealThumb ? (
        <img
          className="meal-card-img"
          src={meal.strMealThumb + '/preview'}
          alt={meal.strMeal}
          loading="lazy"
        />
      ) : (
        <div className="meal-card-img-placeholder">🍽️</div>
      )}
      <p className="meal-card-name">{meal.strMeal}</p>
    </div>
  );
}

export default MealCard;
