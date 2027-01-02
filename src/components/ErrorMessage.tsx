type Props = {
  text: string;
};

// Mensaje que se muestra cuando algo ha fallado
export default function ErrorMessage({ text }: Props) {
  // role="alert" avisa de inmediato a los lectores de pantalla
  return (
    <p className="mensaje mensaje-error" role="alert">
      {text}
    </p>
  );
}