import {
  useState,
  useEffect,
  useCallback,
} from 'react';

export function useConsulta({
  clave,
  consultar,
  cache,
}) {
  const [resultado, setResultado] = useState(null);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      try {
        const guardado = cache.obtener(clave);

        const datos = await (
          guardado !== undefined
            ? guardado
            : consultar(clave, {
                signal: controlador.signal,
              })
        );

        if (controlador.signal.aborted) {
          return;
        }

        if (guardado === undefined) {
          cache.guardar(clave, datos);
        }

        setResultado({
          clave,
          intento,
          datos,
          error: null,
        });
      } catch (error) {
        if (controlador.signal.aborted) {
          return;
        }

        setResultado({
          clave,
          intento,
          datos: null,
          error:
            error instanceof Error
              ? error.message
              : 'Ocurrió un error inesperado.',
        });
      }
    }

    cargar();

    return () => {
      controlador.abort();
    };
  }, [clave, consultar, cache, intento]);

  const reintentar = useCallback(() => {
    cache.eliminar(clave);
    setIntento((anterior) => anterior + 1);
  }, [cache, clave]);

  const vigente =
    resultado !== null &&
    resultado.clave === clave &&
    resultado.intento === intento;

  return {
    datos: vigente ? resultado.datos : null,
    cargando: !vigente,
    error: vigente ? resultado.error : null,
    reintentar,
  };
}