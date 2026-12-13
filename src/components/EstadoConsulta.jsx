export default function EstadoConsulta({
  cargando,
  error,
  reintentar,
}) {
  if (cargando) {
    return (
      <div className="estado-consulta" role="status">
        <span
          className="spinner"
          aria-hidden="true"
        />

        <p>Cargando información...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="estado-error">
        <p role="alert">{error}</p>

        <button
          type="button"
          className="boton"
          onClick={reintentar}
        >
          Reintentar
        </button>
      </div>
    );
  }

  return null;
}