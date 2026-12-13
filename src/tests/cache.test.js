import { describe, test, expect } from '@jest/globals';

import { crearCache } from '../cache/crearCache';

describe('Caché independiente de ActivaFit', () => {
  test('devuelve undefined cuando la clave no existe', () => {
    const cache = crearCache();

    expect(
      cache.obtener('entrenamientos')
    ).toBeUndefined();
  });

  test('guarda y recupera información', () => {
    const cache = crearCache();
    const datos = [{ id: '1', titulo: 'Cardio inicial' }];

    cache.guardar('entrenamientos', datos);

    expect(
      cache.obtener('entrenamientos')
    ).toEqual(datos);
  });

  test('mantiene los datos antes de su expiración', () => {
    let tiempo = 1000;

    const cache = crearCache({
      duracion: 5000,
      ahora: () => tiempo,
    });

    cache.guardar('detalle-1', { id: '1' });

    tiempo = 5999;

    expect(
      cache.obtener('detalle-1')
    ).toEqual({ id: '1' });
  });

  test('elimina los datos cuando expira la caché', () => {
    let tiempo = 1000;

    const cache = crearCache({
      duracion: 5000,
      ahora: () => tiempo,
    });

    cache.guardar('detalle-1', { id: '1' });

    tiempo = 6000;

    expect(
      cache.obtener('detalle-1')
    ).toBeUndefined();
  });

  test('permite invalidar una clave específica', () => {
    const cache = crearCache();

    cache.guardar('detalle-1', { id: '1' });
    cache.guardar('detalle-2', { id: '2' });

    cache.eliminar('detalle-1');

    expect(
      cache.obtener('detalle-1')
    ).toBeUndefined();

    expect(
      cache.obtener('detalle-2')
    ).toEqual({ id: '2' });
  });

  test('permite actualizar información existente', () => {
    const cache = crearCache();

    cache.guardar('detalle-1', { titulo: 'Original' });
    cache.guardar('detalle-1', { titulo: 'Actualizado' });

    expect(
      cache.obtener('detalle-1')
    ).toEqual({ titulo: 'Actualizado' });
  });

  test('mantiene aisladas las distintas instancias', () => {
    const cacheProduccion = crearCache();
    const cachePruebas = crearCache();

    cacheProduccion.guardar('detalle-1', { id: '1' });

    expect(
      cachePruebas.obtener('detalle-1')
    ).toBeUndefined();
  });
});