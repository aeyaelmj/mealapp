export const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const ENDPOINTS = {
  categories: `${BASE_URL}/categories.php`,
  filterByCategory: (category) =>
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
  searchByName: (name) =>
    `${BASE_URL}/search.php?s=${encodeURIComponent(name)}`,
  lookupById: (id) =>
    `${BASE_URL}/lookup.php?i=${id}`,
};

export function getIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (name) {
      ingredients.push({ name, measure: measure || '' });
    }
  }
  return ingredients;
}

export function getInstructionSteps(meal) {
  if (!meal?.strInstructions) return [];
  return meal.strInstructions
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 8);
}
