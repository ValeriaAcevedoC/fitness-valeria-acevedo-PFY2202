import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <main className="contenedor">
      <section className="pagina-error">
        <p className="codigo-error">404</p>

        <h1>Página no encontrada</h1>

        <p>
          La página que buscas no existe o no está disponible.
        </p>

        <Link to="/" className="boton">
          Volver al inicio
        </Link>
      </section>
    </main>
  );
}