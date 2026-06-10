import React, { useState, useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import { ENDPOINTS } from '../api/mealdb';
import CategoryItem from '../components/CategoryItem';
import MealCard from '../components/MealCard';
import Spinner from '../components/Spinner';
import './HomeScreen.css';

function HomeScreen({ onSelectMeal }) {
  const { data: catData, loading: catLoading } = useFetch(ENDPOINTS.categories);
  const categories = catData?.categories || [];

  const [activeCategory, setActiveCategory] = useState('');
  const [filterUrl, setFilterUrl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchUrl, setSearchUrl] = useState(null);

  const { data: filterData, loading: filterLoading } = useFetch(filterUrl);
  const { data: searchData, loading: searchLoading } = useFetch(searchUrl);

  // Sélectionner la première catégorie automatiquement
  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      const first = categories[0].strCategory;
      setActiveCategory(first);
      setFilterUrl(ENDPOINTS.filterByCategory(first));
    }
  }, [categories, activeCategory]);

  const handleCategoryClick = (categoryName) => {
    setActiveCategory(categoryName);
    setSearchQuery('');
    setSearchUrl(null);
    setFilterUrl(ENDPOINTS.filterByCategory(categoryName));
  };

  const handleSearchChange = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim().length >= 2) {
      setSearchUrl(ENDPOINTS.searchByName(q.trim()));
      setFilterUrl(null);
    } else {
      setSearchUrl(null);
      if (activeCategory) {
        setFilterUrl(ENDPOINTS.filterByCategory(activeCategory));
      }
    }
  };

  const isSearching = searchQuery.trim().length >= 2;
  const meals = isSearching
    ? searchData?.meals || []
    : filterData?.meals || [];
  const mealsLoading = isSearching ? searchLoading : filterLoading;

  const sectionTitle = isSearching
    ? `Résultats pour "${searchQuery}"`
    : `Plats de la catégorie: ${activeCategory}`;

  return (
    <div className="home-screen">
      {/* Header */}
      <div className="home-header">
        <h1 className="home-title">Categories</h1>
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search meal by name..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* Catégories */}
      {catLoading ? (
        <Spinner />
      ) : (
        <div className="categories-row">
          {categories.map((cat) => (
            <CategoryItem
              key={cat.idCategory}
              category={cat}
              isActive={activeCategory === cat.strCategory}
              onClick={() => handleCategoryClick(cat.strCategory)}
            />
          ))}
        </div>
      )}

      {/* Section titre */}
      <h2 className="section-title">{sectionTitle}</h2>

      {/* Grille de plats */}
      <div className="meals-container">
        {mealsLoading ? (
          <Spinner />
        ) : meals.length === 0 ? (
          <div className="empty-state">
            <p>Aucun plat trouvé.</p>
          </div>
        ) : (
          <div className="meals-grid">
            {meals.map((meal) => (
              <MealCard
                key={meal.idMeal}
                meal={meal}
                onClick={() => onSelectMeal(meal.idMeal)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeScreen;
