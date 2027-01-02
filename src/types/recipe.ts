// Datos de una receta que usamos en el listado.
// Los nombres son los que envía la API, por eso están en inglés
export type Recipe = {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strCountry: string | null; // Puede venir vacío
  strMealThumb: string;
};