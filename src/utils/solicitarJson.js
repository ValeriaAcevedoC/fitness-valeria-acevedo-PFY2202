export class ErrorApi extends Error {
  constructor(mensaje, codigo, causa) {
    super(mensaje, { cause: causa });

    this.name = 'ErrorApi';
    this.codigo = codigo;
  }
}

export async function solicitarJson(
  ruta,
  {
    signal,
    timeout = 8000,
    ...opciones
  } = {}
) {
  const controlador = new AbortController();

  let tiempoAgotado = false;

  const cancelar = () => {
    controlador.abort(signal.reason);
  };

  if (signal?.aborted) {
    cancelar();
  } else {
    signal?.addEventListener('abort', cancelar, {
      once: true,
    });
  }

  const temporizador = setTimeout(() => {
    tiempoAgotado = true;
    controlador.abort();
  }, timeout);

  try {
    if (controlador.signal.aborted) {
      throw controlador.signal.reason;
    }

    const url = new URL(ruta, window.location.origin);

    const respuesta = await fetch(url.href, {
      ...opciones,
      signal: controlador.signal,
    });

    if (respuesta.status === 404) {
      throw new ErrorApi(
        'No se encontró el recurso solicitado.',
        'NO_ENCONTRADO'
      );
    }

    if (respuesta.status >= 500) {
      throw new ErrorApi(
        'El servidor presenta problemas. Intenta nuevamente.',
        'SERVIDOR'
      );
    }

    if (!respuesta.ok) {
      throw new ErrorApi(
        `No fue posible completar la solicitud (${respuesta.status}).`,
        'HTTP'
      );
    }

    try {
      return await respuesta.json();
    } catch (error) {
      if (controlador.signal.aborted) {
        throw error;
      }

      throw new ErrorApi(
        'El servidor devolvió un formato de datos inválido.',
        'FORMATO_INVALIDO',
        error
      );
    }
  } catch (error) {
    if (tiempoAgotado) {
      throw new ErrorApi(
        'Se agotó el tiempo de espera. Intenta nuevamente.',
        'TIMEOUT',
        error
      );
    }

    if (signal?.aborted) {
      throw signal.reason;
    }

    if (error instanceof ErrorApi) {
      throw error;
    }

    throw new ErrorApi(
      'No fue posible conectar con el servidor.',
      'RED',
      error
    );
  } finally {
    clearTimeout(temporizador);
    signal?.removeEventListener('abort', cancelar);
  }
}