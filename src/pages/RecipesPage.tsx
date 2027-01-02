import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import RecipeList from "../components/RecipeList";
import SearchBar from "../components/SearchBar";
import SelectField from "../components/SelectField";
import Title from "../components/Title";
import {
  getCategories,
  getRecipesByLetter,
  searchRecipes,
} from "../services/recipeService";
import type { Recipe } from "../types/recipe";
import { filterRecipes, getCountries } from "../utils/filterRecipes";

// Página del listado: busca recetas en la API y las muestra
export default function RecipesPage() {
  // Estados: la memoria de la página
  const [recipes, setRecipes] = useState<Recipe[]>([]); // Lista de recetas
  const [loading, setLoading] = useState(true); // ¿Está cargando?
  const [error, setError] = useState(""); // Mensaje de error
  const [search, setSearch] = useState(""); // Texto del buscador

  // Categorías que llegan de la API, con su propia carga y su propio error
  const [categories, setCategories] = useState<string[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");

  // Opciones elegidas en los desplegables ("" significa todas)
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState("");
  const [order, setOrder] = useState("asc");

  // Pide las categorías una sola vez, al aparecer la página
  useEffect(() => {
    async function loadCategories() {
      try {
        setCategories(await getCategories());
      } catch {
        setCategoriesError("No se han podido cargar las categorías.");
      } finally {
        setLoadingCategories(false);
      }
    }

    loadCategories();
  }, []);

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

  // Al buscar otro texto, quitamos el país: quizá ya no esté en los resultados
  function handleSearch(text: string) {
    setSearch(text);
    setCountry("");
  }

  // Se calculan de nuevo cada vez que se dibuja la página
  const countries = getCountries(recipes);
  const visibleRecipes = filterRecipes(recipes, category, country, order);

  return (
    <main className="contenedor">
      <Title text="Recetas" />

      <div className="filtros">
        <SearchBar value={search} onChange={handleSearch} />
        <SelectField
          label="Categoría"
          value={category}
          onChange={setCategory}
          options={[
            { value: "", label: loadingCategories ? "Cargando..." : "Todas" },
            ...categories.map((name) => ({ value: name, label: name })),
          ]}
        />
        <SelectField
          label="País"
          value={country}
          onChange={setCountry}
          options={[
            { value: "", label: "Todos" },
            ...countries.map((name) => ({ value: name, label: name })),
          ]}
        />
        <SelectField
          label="Orden"
          value={order}
          onChange={setOrder}
          options={[
            { value: "asc", label: "Nombre (A-Z)" },
            { value: "desc", label: "Nombre (Z-A)" },
          ]}
        />
      </div>

      {categoriesError && <ErrorMessage text={categoriesError} />}
      {loading && <Loading text="Cargando recetas..." />}
      {error && <ErrorMessage text={error} />}
      {!loading && !error && (
        <>
          <p role="status">Recetas encontradas: {visibleRecipes.length}</p>
          {visibleRecipes.length === 0 ? (
            <p className="mensaje">No hay recetas que coincidan.</p>
          ) : (
            <RecipeList recipes={visibleRecipes} />
          )}
        </>
      )}
    </main>
  );
}
