import { formatearDuracion } from '../utils/formatos';

export default function TarjetaEntrenamiento({
  entrenamiento,
  children,
}) {
  return (
    <article className="tarjeta tarjeta-entrenamiento">
      <span className="categoria">
        {entrenamiento.categoria}
      </span>

      <h3>{entrenamiento.titulo}</h3>

      <p>
        Duración: {formatearDuracion(entrenamiento.duracion)}
      </p>

      <div className="acciones-tarjeta">
        {children}
      </div>
    </article>
  );
}