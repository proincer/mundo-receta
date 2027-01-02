import { Link, useParams } from "react-router-dom";
import Title from "../components/Title";

// Página de detalle: muestra una sola receta
export default function RecipeDetailPage() {
  // useParams lee los datos variables de la dirección.
  // En /recetas/52772, id vale "52772"
  const { id } = useParams();

  return (
    <main className="contenedor">
      <Link to="/recetas">← Volver a las recetas</Link>
      <Title text={`Receta número ${id}`} />
    </main>
  );
}