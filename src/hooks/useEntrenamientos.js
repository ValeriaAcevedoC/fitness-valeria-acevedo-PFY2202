import { useConsulta } from './useConsulta';
import { crearCache } from '../cache/crearCache';

import {
  consultarEntrenamientos,
} from '../services/entrenamientosService';

const cacheEntrenamientos = crearCache();

function obtenerEntrenamientos(_clave, opciones) {
  return consultarEntrenamientos(opciones);
}

export function useEntrenamientos(
  cache = cacheEntrenamientos
) {
  return useConsulta({
    clave: 'entrenamientos',
    consultar: obtenerEntrenamientos,
    cache,
  });
}