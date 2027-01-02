import type { Recipe, RecipeDetail } from "../types/recipe";
import { getIngredients } from "../utils/getIngredients";

// Parte común de todas las direcciones de la API
const API_URL = "https://www.themealdb.com/api/json/v1/1";

// Hace una petición a la API y devuelve los datos ya convertidos.
// No lleva export porque solo se usa dentro de este archivo
async function request(path: string) {
  const response = await fetch(`${API_URL}/${path}`);

  // fetch no falla con errores como 404 o 500: hay que comprobarlo
  if (!response.ok) {
    throw new Error(`La API ha respondido con el error ${response.status}`);
  }

  return response.json();
}

// Pide las recetas que empiezan por una letra
export async function getRecipesByLetter(letter: string): Promise<Recipe[]> {
  const data = await request(`search.php?f=${letter}`);

  // Si no hay resultados, la API no envía una lista: devolvemos una vacía
  return Array.isArray(data.meals) ? data.meals : [];
}
// Pide una receta completa por su id. Devuelve null si no existe
export async function getRecipeById(id: string): Promise<RecipeDetail | null> {
  const data = await request(`lookup.php?i=${encodeURIComponent(id)}`);

  // Si no hay una lista con algún elemento, la receta no existe
  if (!Array.isArray(data.meals) || data.meals.length === 0) {
    return null;
  }

  // La API envía una lista con una sola receta: cogemos la primera
  const meal = data.meals[0];

  // Copiamos todos sus datos y añadimos la lista de ingredientes
  return { ...meal, ingredients: getIngredients(meal) };
}
// Busca recetas cuyo nombre contenga un texto
export async function searchRecipes(text: string): Promise<Recipe[]> {
  const data = await request(`search.php?s=${encodeURIComponent(text)}`);

  return Array.isArray(data.meals) ? data.meals : [];
}
// Pide las categorías y devuelve solo sus nombres, en orden alfabético
export async function getCategories(): Promise<string[]> {
  const data = await request("categories.php");

  // Describimos la única propiedad que nos interesa de cada categoría
  const categories: { strCategory: string }[] = data.categories;
  return categories.map((category) => category.strCategory).sort();
}
