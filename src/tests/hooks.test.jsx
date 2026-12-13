import {
  describe,
  test,
  expect,
  jest,
} from '@jest/globals';

import {
  renderHook,
  waitFor,
  act,
} from '@testing-library/react';

import { crearCache } from '../cache/crearCache';
import { useConsulta } from '../hooks/useConsulta';
import { useEntrenamientos } from '../hooks/useEntrenamientos';
import { useDetalleEntrenamiento } from '../hooks/useDetalleEntrenamiento';

describe('Hook reutilizable useConsulta', () => {
  test('inicia en carga y obtiene los datos correctamente', async () => {
    const cache = crearCache();
    const datos = [{ id: '1' }];

    const consultar = jest.fn().mockResolvedValue(datos);

    const { result } = renderHook(() =>
      useConsulta({
        clave: 'listado',
        consultar,
        cache,
      })
    );

    expect(result.current.cargando).toBe(true);
    expect(result.current.datos).toBeNull();

    await waitFor(() => {
      expect(result.current.cargando).toBe(false);
    });

    expect(result.current.datos).toEqual(datos);
    expect(result.current.error).toBeNull();
    expect(cache.obtener('listado')).toEqual(datos);
  });

  test('reutiliza los datos guardados en la caché', async () => {
    const cache = crearCache();
    const datos = [{ id: '1' }];

    cache.guardar('listado', datos);

    const consultar = jest.fn();

    const { result } = renderHook(() =>
      useConsulta({
        clave: 'listado',
        consultar,
        cache,
      })
    );

    await waitFor(() => {
      expect(result.current.datos).toEqual(datos);
    });

    expect(consultar).not.toHaveBeenCalled();
    expect(result.current.cargando).toBe(false);
  });

  test('controla los errores y permite reintentar', async () => {
    const cache = crearCache();

    const consultar = jest.fn()
      .mockRejectedValueOnce(
        new Error('Error de conexión.')
      )
      .mockResolvedValueOnce([{ id: '1' }]);

    const { result } = renderHook(() =>
      useConsulta({
        clave: 'listado',
        consultar,
        cache,
      })
    );

    await waitFor(() => {
      expect(result.current.error).toBe(
        'Error de conexión.'
      );
    });

    expect(result.current.cargando).toBe(false);
    expect(result.current.datos).toBeNull();
    expect(cache.obtener('listado')).toBeUndefined();

    act(() => {
      result.current.reintentar();
    });

    await waitFor(() => {
      expect(result.current.datos).toEqual([
        { id: '1' },
      ]);
    });

    expect(result.current.error).toBeNull();
    expect(consultar).toHaveBeenCalledTimes(2);
  });

  test('controla errores inesperados', async () => {
    const cache = crearCache();

    const consultar = jest.fn()
      .mockRejectedValue('Error desconocido');

    const { result } = renderHook(() =>
      useConsulta({
        clave: 'listado',
        consultar,
        cache,
      })
    );

    await waitFor(() => {
      expect(result.current.error).toBe(
        'Ocurrió un error inesperado.'
      );
    });

    expect(result.current.cargando).toBe(false);
  });

  test('invalida la caché al solicitar nuevamente los datos', async () => {
    const cache = crearCache();

    cache.guardar('listado', ['Datos anteriores']);

    const consultar = jest.fn()
      .mockResolvedValue(['Datos actualizados']);

    const { result } = renderHook(() =>
      useConsulta({
        clave: 'listado',
        consultar,
        cache,
      })
    );

    await waitFor(() => {
      expect(result.current.datos).toEqual([
        'Datos anteriores',
      ]);
    });

    expect(consultar).not.toHaveBeenCalled();

    act(() => {
      result.current.reintentar();
    });

    await waitFor(() => {
      expect(result.current.datos).toEqual([
        'Datos actualizados',
      ]);
    });

    expect(consultar).toHaveBeenCalledTimes(1);

    expect(cache.obtener('listado')).toEqual([
      'Datos actualizados',
    ]);
  });

  test('cancela la consulta anterior cuando cambia la clave', async () => {
    const cache = crearCache();

    let resolverPrimera;
    let signalPrimera;

    const consultar = jest.fn(
      (clave, { signal }) => {
        if (clave === '1') {
          signalPrimera = signal;

          return new Promise((resolve) => {
            resolverPrimera = resolve;
          });
        }

        return Promise.resolve({ id: clave });
      }
    );

    const { result, rerender } = renderHook(
      ({ clave }) =>
        useConsulta({
          clave,
          consultar,
          cache,
        }),
      {
        initialProps: { clave: '1' },
      }
    );

    rerender({ clave: '2' });

    expect(signalPrimera.aborted).toBe(true);

    await waitFor(() => {
      expect(result.current.datos).toEqual({
        id: '2',
      });
    });

    await act(async () => {
      resolverPrimera({ id: '1' });
    });

    expect(result.current.datos).toEqual({
      id: '2',
    });

    expect(cache.obtener('1')).toBeUndefined();
  });

  test('cancela una petición al desmontar el hook', async () => {
    const cache = crearCache();

    let signalPeticion;
    let rechazarPeticion;

    const consultar = jest.fn(
      (_clave, { signal }) => {
        signalPeticion = signal;

        return new Promise((_resolve, reject) => {
          rechazarPeticion = reject;
        });
      }
    );

    const { unmount } = renderHook(() =>
      useConsulta({
        clave: 'listado',
        consultar,
        cache,
      })
    );

    unmount();

    expect(signalPeticion.aborted).toBe(true);

    await act(async () => {
      rechazarPeticion(
        new Error('Petición cancelada')
      );
    });

    expect(cache.obtener('listado')).toBeUndefined();
  });
});

describe('Hook useEntrenamientos', () => {
  test('obtiene el listado mediante la API REST', async () => {
    const cache = crearCache();

    const { result } = renderHook(() =>
      useEntrenamientos(cache)
    );

    await waitFor(() => {
      expect(result.current.datos).toHaveLength(6);
    });

    expect(result.current.cargando).toBe(false);
    expect(result.current.error).toBeNull();

    expect(result.current.datos[0].titulo).toBe(
      'Cardio inicial'
    );
  });
});

describe('Hook useDetalleEntrenamiento', () => {
  test('obtiene el detalle mediante GraphQL', async () => {
    const cache = crearCache();

    const { result } = renderHook(() =>
      useDetalleEntrenamiento('1', cache)
    );

    await waitFor(() => {
      expect(result.current.datos).toMatchObject({
        id: '1',
        titulo: 'Cardio inicial',
        calorias: 220,
      });
    });

    expect(result.current.datos.ejercicios)
      .toHaveLength(3);

    expect(result.current.error).toBeNull();
    expect(result.current.cargando).toBe(false);
  });

  test('controla un entrenamiento inexistente', async () => {
    const cache = crearCache();

    const { result } = renderHook(() =>
      useDetalleEntrenamiento('999', cache)
    );

    await waitFor(() => {
      expect(result.current.error).toBe(
        'El entrenamiento solicitado no existe.'
      );
    });

    expect(result.current.datos).toBeNull();
    expect(result.current.cargando).toBe(false);
  });
});