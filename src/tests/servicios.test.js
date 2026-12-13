import { describe, test, expect } from '@jest/globals';

import { http, HttpResponse } from 'msw/http';
import { graphql } from 'msw/graphql';
import { delay } from 'msw/utils/delay';

import { server } from '../mocks/server';

import {
  consultarEntrenamientos,
} from '../services/entrenamientosService';

import {
  consultarDetalleEntrenamiento,
} from '../services/detalleEntrenamientoService';

const rutaRest = '*/api/entrenamientos';
const rutaGraphQL = '*/api/graphql';

const apiGraphQL = graphql.link(rutaGraphQL);

/* Pruebas específicas del servicio REST */

describe('Servicio REST de entrenamientos', () => {
  test('obtiene los seis entrenamientos disponibles', async () => {
    const datos = await consultarEntrenamientos();

    expect(datos).toHaveLength(6);

    expect(datos[0]).toEqual({
      id: '1',
      titulo: 'Cardio inicial',
      duracion: 30,
      categoria: 'Cardio',
    });
  });

  test('acepta un listado vacío', async () => {
    server.use(
      http.get(rutaRest, () =>
        HttpResponse.json([])
      )
    );

    await expect(
      consultarEntrenamientos()
    ).resolves.toEqual([]);
  });

  test('rechaza un listado con formato inválido', async () => {
    server.use(
      http.get(rutaRest, () =>
        HttpResponse.json([
          {
            id: '1',
            titulo: 'Cardio inicial',
          },
        ])
      )
    );

    await expect(
      consultarEntrenamientos()
    ).rejects.toMatchObject({
      codigo: 'FORMATO_INVALIDO',
      message:
        'El listado de entrenamientos tiene un formato inválido.',
    });
  });
});

/* Pruebas específicas del servicio GraphQL */

describe('Servicio GraphQL de entrenamientos', () => {
  test('obtiene el detalle de un entrenamiento', async () => {
    const detalle =
      await consultarDetalleEntrenamiento('1');

    expect(detalle).toMatchObject({
      id: '1',
      titulo: 'Cardio inicial',
      duracion: 30,
      categoria: 'Cardio',
      calorias: 220,
    });

    expect(detalle.ejercicios).toHaveLength(3);

    expect(detalle.ejercicios[0]).toEqual({
      nombre: 'Saltos de tijera',
      series: 3,
      repeticiones: '20',
    });
  });

  test('controla un entrenamiento inexistente', async () => {
    await expect(
      consultarDetalleEntrenamiento('999')
    ).rejects.toMatchObject({
      codigo: 'NO_ENCONTRADO',
      message:
        'El entrenamiento solicitado no existe.',
    });
  });

  test('traduce los errores GraphQL a mensajes comprensibles', async () => {
    server.use(
      apiGraphQL.query(
        'DetalleEntrenamiento',
        () =>
          HttpResponse.json({
            errors: [
              {
                message: 'Internal resolver error',
              },
            ],
          })
      )
    );

    await expect(
      consultarDetalleEntrenamiento('1')
    ).rejects.toMatchObject({
      codigo: 'GRAPHQL',
      message:
        'No fue posible obtener el detalle del entrenamiento.',
      cause: [
        {
          message: 'Internal resolver error',
        },
      ],
    });
  });

  test('rechaza un detalle con estructura inválida', async () => {
    server.use(
      apiGraphQL.query(
        'DetalleEntrenamiento',
        () =>
          HttpResponse.json({
            data: {
              entrenamiento: {
                id: '1',
                titulo: 'Cardio inicial',
                calorias: '220',
              },
            },
          })
      )
    );

    await expect(
      consultarDetalleEntrenamiento('1')
    ).rejects.toMatchObject({
      codigo: 'FORMATO_INVALIDO',
      message:
        'El detalle del entrenamiento tiene un formato inválido.',
    });
  });

  test('rechaza una respuesta sin datos', async () => {
    server.use(
      apiGraphQL.query(
        'DetalleEntrenamiento',
        () =>
          HttpResponse.json({
            data: null,
          })
      )
    );

    await expect(
      consultarDetalleEntrenamiento('1')
    ).rejects.toMatchObject({
      codigo: 'FORMATO_INVALIDO',
    });
  });
});

/* Escenarios compartidos entre REST y GraphQL */

describe.each([
  [
    'REST',
    consultarEntrenamientos,
    (resolver) => http.get(rutaRest, resolver),
  ],
  [
    'GraphQL',
    (opciones) =>
      consultarDetalleEntrenamiento('1', opciones),
    (resolver) => http.post(rutaGraphQL, resolver),
  ],
])(
  'Manejo de errores compartido: %s',
  (_nombre, consultar, crearHandler) => {
    test.each([
      [
        404,
        'NO_ENCONTRADO',
        'No se encontró el recurso solicitado.',
      ],
      [
        500,
        'SERVIDOR',
        'El servidor presenta problemas. Intenta nuevamente.',
      ],
      [
        403,
        'HTTP',
        'No fue posible completar la solicitud (403).',
      ],
    ])(
      'controla una respuesta HTTP %i',
      async (estado, codigo, mensaje) => {
        server.use(
          crearHandler(() =>
            HttpResponse.json(
              { error: 'Error simulado' },
              { status: estado }
            )
          )
        );

        await expect(
          consultar()
        ).rejects.toMatchObject({
          codigo,
          message: mensaje,
        });
      }
    );

    test('detecta una respuesta JSON inválida', async () => {
      server.use(
        crearHandler(() =>
          new HttpResponse('JSON incorrecto', {
            status: 200,
            headers: {
              'Content-Type': 'application/json',
            },
          })
        )
      );

      await expect(
        consultar()
      ).rejects.toMatchObject({
        codigo: 'FORMATO_INVALIDO',
        message:
          'El servidor devolvió un formato de datos inválido.',
      });
    });

    test('controla los fallos de conexión', async () => {
      server.use(
        crearHandler(() =>
          HttpResponse.error()
        )
      );

      await expect(
        consultar()
      ).rejects.toMatchObject({
        codigo: 'RED',
        message:
          'No fue posible conectar con el servidor.',
      });
    });

    test('controla el tiempo máximo de espera', async () => {
      server.use(
        crearHandler(async () => {
          await delay(200);

          return HttpResponse.json({});
        })
      );

      await expect(
        consultar({ timeout: 50 })
      ).rejects.toMatchObject({
        codigo: 'TIMEOUT',
        message:
          'Se agotó el tiempo de espera. Intenta nuevamente.',
      });
    });

    test('controla una petición cancelada previamente', async () => {
      const controlador = new AbortController();

      const motivo = new Error(
        'Solicitud cancelada'
      );

      controlador.abort(motivo);

      await expect(
        consultar({
          signal: controlador.signal,
        })
      ).rejects.toBe(motivo);
    });

    test('permite cancelar una petición en curso', async () => {
      const controlador = new AbortController();

      const motivo = new Error(
        'Petición interrumpida'
      );

      server.use(
        crearHandler(async () => {
          await delay(200);

          return HttpResponse.json({});
        })
      );

      const peticion = consultar({
        signal: controlador.signal,
      });

      controlador.abort(motivo);

      await expect(peticion).rejects.toBe(motivo);
    });
  }
);