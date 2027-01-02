import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import RecipesPage from "./pages/RecipesPage";
import RecipeDetailPage from "./pages/RecipeDetailPage";

// Componente raíz: decide qué página mostrar según la dirección
export default function App() {
  return (
    // BrowserRouter permite usar rutas en todo lo que contiene
    <BrowserRouter>
      {/* Está fuera de Routes, por eso se ve en todas las páginas */}
      <Header />

      {/* Routes muestra solo la ruta que coincide con la dirección */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/recetas" element={<RecipesPage />} />
        <Route path="/recetas/:id" element={<RecipeDetailPage />} />
        {/* El asterisco recoge cualquier dirección que no exista */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}