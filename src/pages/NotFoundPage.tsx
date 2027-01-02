import { Link } from "react-router-dom";
import Title from "../components/Title";

// Página 404: se muestra cuando la dirección no existe
export default function NotFoundPage() {
  return (
    <main className="contenedor">
      <Title text="Página no encontrada" />
      <p>La dirección que has escrito no existe.</p>
      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </main>
  );
}