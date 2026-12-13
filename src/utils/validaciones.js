function esTexto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function esEnteroPositivo(valor) {
  return Number.isInteger(valor) && valor > 0;
}

export function esEntrenamiento(valor) {
  return (
    esTexto(valor?.id) &&
    esTexto(valor.titulo) &&
    esEnteroPositivo(valor.duracion) &&
    esTexto(valor.categoria)
  );
}

export function esListadoEntrenamientos(datos) {
  return (
    Array.isArray(datos) &&
    datos.every(esEntrenamiento)
  );
}

export function esEjercicio(valor) {
  return (
    esTexto(valor?.nombre) &&
    esEnteroPositivo(valor.series) &&
    esTexto(valor.repeticiones)
  );
}

export function esDetalleEntrenamiento(valor) {
  return (
    esEntrenamiento(valor) &&
    Number.isFinite(valor.calorias) &&
    valor.calorias >= 0 &&
    Array.isArray(valor.ejercicios) &&
    valor.ejercicios.every(esEjercicio)
  );
}