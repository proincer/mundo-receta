import { useEffect, useState } from "react";

// Lee el tema guardado. La primera vez no hay ninguno: usa el claro
function getSavedTheme() {
  return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}

// Botón para cambiar entre tema claro y oscuro
export default function ThemeToggle() {
  // Pasamos la función sin paréntesis: React la llama solo la primera vez
  const [theme, setTheme] = useState(getSavedTheme);

  // Cada vez que cambia el tema, lo aplica y lo guarda
  useEffect(() => {
    // Escribe data-theme="dark" en <html>, y el CSS cambia los colores
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <button
      type="button"
      className="boton-tema"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      {theme === "light" ? "Tema oscuro" : "Tema claro"}
    </button>
  );
}