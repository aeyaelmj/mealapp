import React from 'react';
import useFetch from '../hooks/useFetch';
import { ENDPOINTS, getIngredients, getInstructionSteps } from '../api/mealdb';
import Spinner from '../components/Spinner';
import './DetailScreen.css';

function DetailScreen({ mealId, onBack }) {
  const { data, loading, error } = useFetch(ENDPOINTS.lookupById(mealId));
  const meal = data?.meals?.[0] || null;

  const ingredients = meal ? getIngredients(meal) : [];
  const steps = meal ? getInstructionSteps(meal) : [];

  return (
    <div className="detail-screen">
      {/* Header */}
      <div className="detail-header">
        <button className="back-btn" onClick={onBack}>
          {'< '}Go back
        </button>
      </div>

      {loading && <Spinner />}
      {error && (
        <div className="error-state">
          <p>Une erreur est survenue. Réessayez.</p>
        </div>
      )}

      {!loading && !error && !meal && (
        <div className="error-state">
          <p>Recette introuvable.</p>
        </div>
      )}

      {!loading && meal && (
        <div className="detail-scroll">
          {/* Image */}
          {meal.strMealThumb ? (
            <img
              className="detail-hero-img"
              src={meal.strMealThumb}
              alt={meal.strMeal}
            />
          ) : (
            <div className="detail-hero-placeholder">🍽️</div>
          )}

          <div className="detail-body">
            {/* Titre */}
            <h2 className="detail-title">{meal.strMeal}</h2>

            {/* Ingrédients */}
            <h3 className="detail-section-title">Ingredients</h3>
            <ul className="ingredients-list">
              {ingredients.map((ing, index) => (
                <li className="ingredient-row" key={index}>
                  <span className="ingredient-left">
                    <span className="ingredient-bullet"></span>
                    {ing.name}
                  </span>
                  <span className="ingredient-measure">{ing.measure}</span>
                </li>
              ))}
            </ul>

            {/* Instructions */}
            <h3 className="detail-section-title">Instructions</h3>
            <div className="instructions-list">
              {steps.map((step, index) => (
                <div className="instruction-step" key={index}>
                  <div className="step-number">{index + 1}</div>
                  <p className="step-text">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DetailScreen;
