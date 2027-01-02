type Props = {
  text: string;
};

// Mensaje que se muestra mientras llegan los datos
export default function Loading({ text }: Props) {
  // role="status" hace que los lectores de pantalla lo anuncien
  return (
    <p className="mensaje" role="status">
      {text}
    </p>
  );
}