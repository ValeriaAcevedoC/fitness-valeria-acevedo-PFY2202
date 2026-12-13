import { useState } from 'react';
import { Link } from 'react-router-dom';

import { useEntrenamientos } from '../hooks/useEntrenamientos';
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento';
import EstadoConsulta from '../components/EstadoConsulta';

export default function Entrenamientos({ cache }) {
  const [categoria, setCategoria] = useState('Todas');

  const {
    datos,
    cargando,
    error,
    reintentar,
  } = useEntrenamientos(cache);

  const entrenamientos = datos ?? [];

  const categorias = [
    'Todas',
    ...new Set(
      entrenamientos.map((item) => item.categoria)
    ),
  ];

  const entrenamientosFiltrados =
    categoria === 'Todas'
      ? entrenamientos
      : entrenamientos.filter(
          (item) => item.categoria === categoria
        );

  return (
    <main className="contenedor">
      <section className="cabecera-pagina">
        <p className="subtitulo">ENCUENTRA TU RUTINA</p>

        <h1>Entrenamientos</h1>

        <p>
          Explora nuestras rutinas y selecciona las
          que mejor se adapten a tus objetivos.
        </p>
      </section>

      <EstadoConsulta
        cargando={cargando}
        error={error}
        reintentar={reintentar}
      />

      {!cargando && !error && (
        <>
          <div className="filtros">
            <label htmlFor="categoria">
              Filtrar por categoría
            </label>

            <select
              id="categoria"
              value={categoria}
              onChange={(evento) =>
                setCategoria(evento.target.value)
              }
            >
              {categorias.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </div>

          <p className="contador" role="status">
            Entrenamientos encontrados: {
              entrenamientosFiltrados.length
            }
          </p>

          {entrenamientosFiltrados.length === 0 ? (
            <div className="estado-vacio">
              <p>No hay entrenamientos disponibles.</p>
            </div>
          ) : (
            <div className="cuadricula">
              {entrenamientosFiltrados.map(
                (entrenamiento) => (
                  <TarjetaEntrenamiento
                    key={entrenamiento.id}
                    entrenamiento={entrenamiento}
                  >
                    <Link
                      className="boton"
                      to={`/entrenamientos/${entrenamiento.id}`}
                      aria-label={`Ver detalle de ${entrenamiento.titulo}`}
                    >
                      Ver detalle
                    </Link>
                  </TarjetaEntrenamiento>
                )
              )}
            </div>
          )}
        </>
      )}
    </main>
  );
}