// La API envía los ingredientes en 20 propiedades sueltas:
// strIngredient1, strMeasure1, strIngredient2, strMeasure2...
// Esta función los reúne en una lista: ["200 g Arroz", "2 Huevos"]
export function getIngredients(meal: Record<string, string | null>): string[] {
  const ingredients: string[] = [];

  for (let i = 1; i <= 20; i++) {
    // Si vienen vacíos, usamos "" y quitamos los espacios sobrantes
    const name = (meal[`strIngredient${i}`] || "").trim();
    const measure = (meal[`strMeasure${i}`] || "").trim();

    // Solo añadimos los que tienen nombre
    if (name) {
      ingredients.push(`${measure} ${name}`.trim());
    }
  }

  return ingredients;
}