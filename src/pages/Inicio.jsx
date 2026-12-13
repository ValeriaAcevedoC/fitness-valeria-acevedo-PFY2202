import { Link } from 'react-router-dom';

export default function Inicio() {
  return (
    <main className="contenedor">
      <section className="hero">
        <p className="etiqueta">TU BIENESTAR, TU RITMO</p>

        <h1>Supera tus límites con ActivaFit</h1>

        <p>
          Descubre nuevos entrenamientos, organiza tu plan
          de ejercicio y realiza un seguimiento de tus objetivos.
        </p>

        <Link to="/entrenamientos" className="boton">
          Explorar entrenamientos
        </Link>
      </section>

      <section className="beneficios">
        <h2>Comienza tu próximo desafío</h2>

        <div className="cuadricula">
          <article className="tarjeta">
            <h3>Cardio</h3>
            <p>
              Mejora tu resistencia y capacidad cardiovascular.
            </p>
          </article>

          <article className="tarjeta">
            <h3>Fuerza</h3>
            <p>
              Desarrolla tu musculatura y fortalece tu cuerpo.
            </p>
          </article>

          <article className="tarjeta">
            <h3>Flexibilidad</h3>
            <p>
              Mejora tu movilidad y bienestar físico.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}