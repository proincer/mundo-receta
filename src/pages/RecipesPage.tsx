import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";
import Title from "../components/Title";
import { getRecipesByLetter, searchRecipes } from "../services/recipeService";
import type { Recipe } from "../types/recipe";

// Página del listado: busca recetas en la API y las muestra
export default function RecipesPage() {
  // Estados: la memoria de la página
  const [recipes, setRecipes] = useState<Recipe[]>([]); // Lista de recetas
  const [loading, setLoading] = useState(true); // ¿Está cargando?
  const [error, setError] = useState(""); // Mensaje de error
  const [search, setSearch] = useState(""); // Texto del buscador

  // Se ejecuta al aparecer la página y cada vez que cambia el texto
  useEffect(() => {
    // Indica si esta búsqueda sigue siendo la última
    let active = true;

    async function loadRecipes() {
      setLoading(true);
      setError("");

      try {
        const text = search.trim();
        // Sin texto, mostramos las recetas que empiezan por "b"
        const data = text
          ? await searchRecipes(text)
          : await getRecipesByLetter("b");

        if (active) setRecipes(data);
      } catch {
        if (active) {
          setError("No se han podido cargar las recetas. Inténtalo de nuevo.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    // Espera 400 ms para no llamar a la API con cada letra
    const timer = setTimeout(loadRecipes, 400);

    // Limpieza: si el texto cambia, anula la búsqueda anterior
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [search]);

  return (
    <main className="contenedor">
      <Title text="Recetas" />

      <SearchBar value={search} onChange={setSearch} />

      {loading && <Loading text="Cargando recetas..." />}
      {error && <ErrorMessage text={error} />}
      {!loading && !error && (
        <>
          <p role="status">Recetas encontradas: {recipes.length}</p>
          {recipes.length === 0 ? (
            <p className="mensaje">No hay recetas que coincidan.</p>
          ) : (
            <RecipeList recipes={recipes} />
          )}
        </>
      )}
    </main>
  );
}
