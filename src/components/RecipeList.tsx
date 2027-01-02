import type { Recipe } from "../types/recipe";
import RecipeCard from "./RecipeCard";

type Props = {
  recipes: Recipe[];
};

// Cuadrícula de recetas: crea una tarjeta por cada una
export default function RecipeList({ recipes }: Props) {
  return (
    <ul className="lista-recetas">
      {recipes.map((recipe) => (
        <li key={recipe.idMeal}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  );
}