import { Link, useParams } from 'react-router-dom';

import { useDetalleEntrenamiento } from '../hooks/useDetalleEntrenamiento';
import { usePlan } from '../hooks/usePlan';
import EstadoConsulta from '../components/EstadoConsulta';

import {
  formatearDuracion,
  formatearCalorias,
  formatearRepeticiones,
} from '../utils/formatos';

export default function DetalleEntrenamiento({ cache }) {
  const { id } = useParams();

  const {
    datos,
    cargando,
    error,
    reintentar,
  } = useDetalleEntrenamiento(id,cache);

  const {
    plan,
    agregarEntrenamiento,
  } = usePlan();

  const registrado = plan.some(
    (item) => item.id === id
  );

  return (
    <main className="contenedor">
      <Link
        to="/entrenamientos"
        className="enlace-volver"
      >
        ← Volver a entrenamientos
      </Link>

      <EstadoConsulta
        cargando={cargando}
        error={error}
        reintentar={reintentar}
      />

      {!cargando && !error && datos && (
        <>
          <section className="detalle-cabecera">
            <span className="categoria">
              {datos.categoria}
            </span>

            <h1>{datos.titulo}</h1>

            <p>
              Conoce los ejercicios que forman parte
              de esta rutina de entrenamiento.
            </p>

            <dl className="resumen-entrenamiento">
              <div className="indicador">
                <dt>Duración</dt>
                <dd>
                  {formatearDuracion(datos.duracion)}
                </dd>
              </div>

              <div className="indicador">
                <dt>Calorías estimadas</dt>
                <dd>
                  {formatearCalorias(datos.calorias)}
                </dd>
              </div>

              <div className="indicador">
                <dt>Ejercicios</dt>
                <dd>{datos.ejercicios.length}</dd>
              </div>
            </dl>

            <div className="acciones-detalle">
              <button
                type="button"
                className="boton boton-agregar"
                disabled={registrado}
                onClick={() =>
                  agregarEntrenamiento(datos)
                }
              >
                {registrado
                  ? 'Entrenamiento agregado'
                  : 'Agregar a mi plan'}
              </button>

              {registrado && (
                <Link
                  to="/mi-plan"
                  className="boton-claro"
                >
                  Ver mi plan
                </Link>
              )}
            </div>

            <p
              className="confirmacion-registro"
              role="status"
            >
              {registrado
                ? 'Este entrenamiento forma parte de tu plan personal.'
                : ''}
            </p>
          </section>

          <section className="seccion-ejercicios">
            <h2>Ejercicios del entrenamiento</h2>

            {datos.ejercicios.length === 0 ? (
              <div className="estado-vacio">
                <p>
                  No hay ejercicios disponibles.
                </p>
              </div>
            ) : (
              <div className="cuadricula">
                {datos.ejercicios.map(
                  (ejercicio, indice) => (
                    <article
                      className="tarjeta tarjeta-ejercicio"
                      key={`${ejercicio.nombre}-${indice}`}
                    >
                      <span className="numero-ejercicio">
                        {indice + 1}
                      </span>

                      <h3>{ejercicio.nombre}</h3>

                      <p>Series: {ejercicio.series}</p>

                      <p>
                        Repeticiones o tiempo: {
                          formatearRepeticiones(
                            ejercicio.repeticiones
                          )
                        }
                      </p>
                    </article>
                  )
                )}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}