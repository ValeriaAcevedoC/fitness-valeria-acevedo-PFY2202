export function crearCache({
  duracion = 300000,
  ahora = Date.now,
} = {}) {
  const almacenamiento = new Map();

  function obtener(clave) {
    const registro = almacenamiento.get(clave);

    if (!registro) {
      return undefined;
    }

    if (ahora() >= registro.expiracion) {
      almacenamiento.delete(clave);
      return undefined;
    }

    return registro.datos;
  }

  function guardar(clave, datos) {
    almacenamiento.set(clave, {
      datos,
      expiracion: ahora() + duracion,
    });
  }

  function eliminar(clave) {
    almacenamiento.delete(clave);
  }

  return {
    obtener,
    guardar,
    eliminar,
  };
}