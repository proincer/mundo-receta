import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import RecipeList from "../components/RecipeList";
import Title from "../components/Title";
import { getRecipesByLetter } from "../services/recipeService";
import type { Recipe } from "../types/recipe";

// Página del listado: pide las recetas a la API y las muestra
export default function RecipesPage() {
  // Estados: la memoria de la página
  const [recipes, setRecipes] = useState<Recipe[]>([]); // Lista de recetas
  const [loading, setLoading] = useState(true); // ¿Está cargando?
  const [error, setError] = useState(""); // Mensaje de error

  // Se ejecuta al aparecer la página
  useEffect(() => {
    async function loadRecipes() {
      try {
        const data = await getRecipesByLetter("b");
        setRecipes(data);
      } catch {
        setError("No se han podido cargar las recetas. Inténtalo de nuevo.");
      } finally {
        // Haya ido bien o mal, ya no está cargando
        setLoading(false);
      }
    }

    loadRecipes();
  }, []); // Lista vacía: no se repite al cambiar los estados

   return (
    <main className="contenedor">
      <Title text="Recetas" />

      {/* Solo se muestra uno de los tres bloques */}
      {loading && <Loading text="Cargando recetas..." />}
      {error && <ErrorMessage text={error} />}
      {!loading && !error && <RecipeList recipes={recipes} />}
    </main>
  );
}
