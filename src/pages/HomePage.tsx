import { Link } from "react-router-dom";
import Title from "../components/Title";

// Página de inicio: presenta la aplicación
export default function HomePage() {
  return (
    <main className="contenedor">
      {/* Reutilizamos Title y le pasamos el texto por props */}
      <Title text="Cocina sin fronteras" />
      <p>Descubre recetas de distintos países.</p>
      <Link to="/recetas" className="boton">
        Ver recetas
      </Link>
    </main>
  );
}