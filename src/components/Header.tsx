import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

// Cabecera común: aparece en todas las páginas de la aplicación
export default function Header() {
  return (
    <header className="cabecera">
      <div className="cabecera-contenido">
        {/* Link cambia de página sin recargar el navegador */}
        <Link to="/" className="logo">
          Mundo Receta
        </Link>

        {/* NavLink añade la clase "active" al enlace de la página actual */}
        <nav className="menu" aria-label="Menú principal">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/recetas">Recetas</NavLink>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}