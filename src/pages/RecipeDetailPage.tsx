import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import Title from "../components/Title";
import { getRecipeById } from "../services/recipeService";
import type { RecipeDetail } from "../types/recipe";

// Página de detalle: muestra una sola receta
export default function RecipeDetailPage() {
  // En /recetas/52772, id vale "52772"
  const { id } = useParams();

  const [recipe, setRecipe] = useState<RecipeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Pide la receta al aparecer la página o si cambia el id
  useEffect(() => {
    async function loadRecipe() {
      try {
        const data = await getRecipeById(id ?? "");

        if (data) {
          setRecipe(data);
        } else {
          setError("Esta receta no existe.");
        }
      } catch {
        setError("No se ha podido cargar la receta. Inténtalo de nuevo.");
      } finally {
        setLoading(false);
      }
    }

    loadRecipe();
  }, [id]);

  return (
    <main className="contenedor">
      <Link to="/recetas" className="volver">
        ← Volver a las recetas
      </Link>

      {loading && <Loading text="Cargando receta..." />}
      {error && <ErrorMessage text={error} />}
      {recipe && (
        <article>
          <Title text={recipe.strMeal} />
          <p>
            {recipe.strCategory} · {recipe.strCountry || "País desconocido"}
          </p>

          <div className="detalle">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
            <section>
              <h2>Ingredientes</h2>
              <ul>
                {/* Puede haber ingredientes repetidos: usamos la posición como key */}
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </section>
          </div>

          <section>
            <h2>Preparación</h2>
            <p className="instrucciones">{recipe.strInstructions}</p>
          </section>
        </article>
      )}
    </main>
  );
}