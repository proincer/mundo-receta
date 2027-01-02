import type { Recipe } from "../types/recipe";

// Filtra por categoría y país, y ordena por nombre.
// Un filtro vacío ("") significa que no se aplica
export function filterRecipes(
  recipes: Recipe[],
  category: string,
  country: string,
  order: string,
): Recipe[] {
  // filter crea una lista nueva solo con las recetas que cumplen todo
  const filtered = recipes.filter((recipe) => {
    const categoryOk = category === "" || recipe.strCategory === category;
    const countryOk = country === "" || recipe.strCountry === country;
    return categoryOk && countryOk;
  });

  // localeCompare compara textos; al cambiar a y b se invierte el orden
  return filtered.sort((a, b) =>
    order === "asc"
      ? a.strMeal.localeCompare(b.strMeal)
      : b.strMeal.localeCompare(a.strMeal),
  );
}

// Devuelve los países de las recetas, sin repetir y ordenados
export function getCountries(recipes: Recipe[]): string[] {
  const countries: string[] = [];

  for (const recipe of recipes) {
    const country = recipe.strCountry;
    if (country && !countries.includes(country)) {
      countries.push(country);
    }
  }

  return countries.sort();
}