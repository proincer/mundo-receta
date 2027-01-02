// Datos que recibe el componente desde su padre (props)
type Props = {
  text: string;
};

// Título principal reutilizable en todas las páginas
export default function Title({ text }: Props) {
  return <h1 className="titulo">{text}</h1>;
} 