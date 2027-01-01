import Title from "../components/Title";

// Página de inicio: presenta la aplicación
export default function HomePage() {
  return (
    <main className="contenedor">
      {/* Reutilizamos Title y le pasamos el texto por props */}
      <Title text="Mundo Receta" />
      <p>Descubre recetas de distintos países.</p>
    </main>
  );
}