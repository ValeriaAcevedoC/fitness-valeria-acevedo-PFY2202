import { Link } from 'react-router-dom';

import { usePlan } from '../hooks/usePlan';
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento';

export default function MiPlan() {
  const {
    plan,
    alternarCompletado,
    eliminarEntrenamiento,
  } = usePlan();

  const total = plan.length;

  const completados = plan.filter(
    (item) => item.completado
  ).length;

  const pendientes = total - completados;

  const porcentaje =
    total === 0
      ? 0
      : Math.round((completados / total) * 100);

  return (
    <main className="contenedor">
      <section className="cabecera-pagina">
        <p className="subtitulo">
          SUPERA TUS OBJETIVOS
        </p>

        <h1>Mi plan de entrenamiento</h1>

        <p>
          Organiza tus rutinas y realiza un
          seguimiento de tu progreso.
        </p>
      </section>

      <section
        className="resumen-plan"
        aria-label="Resumen del plan"
      >
        <div className="indicador-plan">
          <p>Registrados</p>
          <strong>{total}</strong>
        </div>

        <div className="indicador-plan">
          <p>Completados</p>
          <strong>{completados}</strong>
        </div>

        <div className="indicador-plan">
          <p>Pendientes</p>
          <strong>{pendientes}</strong>
        </div>
      </section>

      <section className="progreso-plan">
        <div className="cabecera-progreso">
          <h2>Progreso del plan</h2>
          <strong>{porcentaje} %</strong>
        </div>

        <progress
          className="barra-progreso"
          value={porcentaje}
          max={100}
          aria-label="Progreso del plan"
        />

        <p role="status">
          {completados} de {total} entrenamientos completados
        </p>
      </section>

      <section className="seccion-plan">
        <h2>Mis entrenamientos</h2>

        {total === 0 ? (
          <div className="estado-vacio">
            <h3>Tu plan está vacío</h3>

            <p>
              Explora los entrenamientos disponibles
              y agrega tus rutinas favoritas.
            </p>

            <Link
              to="/entrenamientos"
              className="boton"
            >
              Explorar entrenamientos
            </Link>
          </div>
        ) : (
          <div className="cuadricula">
            {plan.map((entrenamiento) => {
              const accion = entrenamiento.completado
                ? 'Marcar pendiente'
                : 'Marcar completado';

              return (
                <TarjetaEntrenamiento
                  key={entrenamiento.id}
                  entrenamiento={entrenamiento}
                >
                  <span
                    className={
                      entrenamiento.completado
                        ? 'estado-plan completado'
                        : 'estado-plan pendiente'
                    }
                  >
                    {entrenamiento.completado
                      ? 'Completado'
                      : 'Pendiente'}
                  </span>

                  <button
                    type="button"
                    className="boton"
                    aria-label={`${accion}: ${entrenamiento.titulo}`}
                    onClick={() =>
                      alternarCompletado(
                        entrenamiento.id
                      )
                    }
                  >
                    {accion}
                  </button>

                  <Link
                    className="boton-secundario"
                    to={`/entrenamientos/${entrenamiento.id}`}
                    aria-label={`Ver detalle de ${entrenamiento.titulo}`}
                  >
                    Ver detalle
                  </Link>

                  <button
                    type="button"
                    className="boton-eliminar"
                    aria-label={`Eliminar ${entrenamiento.titulo}`}
                    onClick={() =>
                      eliminarEntrenamiento(
                        entrenamiento.id
                      )
                    }
                  >
                    Eliminar
                  </button>
                </TarjetaEntrenamiento>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}