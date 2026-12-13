import { useConsulta } from './useConsulta';
import { crearCache } from '../cache/crearCache';

import {
  consultarDetalleEntrenamiento,
} from '../services/detalleEntrenamientoService';

const cacheDetalle = crearCache();

export function useDetalleEntrenamiento(
  id,
  cache = cacheDetalle
) {
  return useConsulta({
    clave: id,
    consultar: consultarDetalleEntrenamiento,
    cache,
  });
}