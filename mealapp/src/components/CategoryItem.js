import React from 'react';
import './CategoryItem.css';

function CategoryItem({ category, isActive, onClick }) {
  return (
    <div className="category-item" onClick={onClick}>
      {category.strCategoryThumb ? (
        <img
          className={`category-img${isActive ? ' active' : ''}`}
          src={category.strCategoryThumb}
          alt={category.strCategory}
          loading="lazy"
        />
      ) : (
        <div className={`category-img-placeholder${isActive ? ' active' : ''}`}>
          🍽️
        </div>
      )}
      <span className="category-name">{category.strCategory}</span>
    </div>
  );
}

export default CategoryItem;
