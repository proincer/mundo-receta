import type { Recipe } from "../types/recipe";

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
