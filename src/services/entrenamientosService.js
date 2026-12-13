import {
  solicitarJson,
  ErrorApi,
} from '../utils/solicitarJson';

import {
  esListadoEntrenamientos,
} from '../utils/validaciones';

export async function consultarEntrenamientos(
  { signal, timeout = 8000 } = {}
) {
  const datos = await solicitarJson(
    '/api/entrenamientos',
    {
      method: 'GET',
      signal,
      timeout,
    }
  );

  if (!esListadoEntrenamientos(datos)) {
    throw new ErrorApi(
      'El listado de entrenamientos tiene un formato inválido.',
      'FORMATO_INVALIDO'
    );
  }

  return datos;
}