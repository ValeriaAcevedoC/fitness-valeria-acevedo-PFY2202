import {
  solicitarJson,
  ErrorApi,
} from '../utils/solicitarJson';

import {
  esDetalleEntrenamiento,
} from '../utils/validaciones';

const CONSULTA_DETALLE = `
  query DetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      titulo
      duracion
      categoria
      calorias
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`;

export async function consultarDetalleEntrenamiento(
  id,
  { signal, timeout = 8000 } = {}
) {
  const respuesta = await solicitarJson(
    '/api/graphql',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        operationName: 'DetalleEntrenamiento',
        query: CONSULTA_DETALLE,
        variables: { id },
      }),
      signal,
      timeout,
    }
  );

  if (
    Array.isArray(respuesta?.errors) &&
    respuesta.errors.length > 0
  ) {
    const noEncontrado = respuesta.errors.some(
      (error) =>
        error?.extensions?.code === 'NOT_FOUND'
    );

    if (noEncontrado) {
      throw new ErrorApi(
        'El entrenamiento solicitado no existe.',
        'NO_ENCONTRADO',
        respuesta.errors
      );
    }

    throw new ErrorApi(
      'No fue posible obtener el detalle del entrenamiento.',
      'GRAPHQL',
      respuesta.errors
    );
  }

  const detalle = respuesta?.data?.entrenamiento;

  if (!esDetalleEntrenamiento(detalle)) {
    throw new ErrorApi(
      'El detalle del entrenamiento tiene un formato inválido.',
      'FORMATO_INVALIDO'
    );
  }

  return detalle;
}