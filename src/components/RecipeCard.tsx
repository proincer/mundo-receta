import type { Recipe } from "../types/recipe";

type Props = {
  recipe: Recipe;
};

// Tarjeta con los datos principales de una receta
export default function RecipeCard({ recipe }: Props) {
  return (
    <article className="tarjeta">
      {/* loading="lazy": la foto se descarga al acercarse a ella */}
      <img src={recipe.strMealThumb} alt={recipe.strMeal} loading="lazy" />
      <div className="tarjeta-datos">
        <h2>{recipe.strMeal}</h2>
        <p>
          {/* Si no hay país, muestra el texto de la derecha */}
          {recipe.strCategory} · {recipe.strCountry || "País desconocido"}
        </p>
      </div>
    </article>
  );
}