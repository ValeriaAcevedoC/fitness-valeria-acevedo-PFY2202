import { http, HttpResponse } from 'msw/http';
import { graphql } from 'msw/graphql';
import { delay } from 'msw/utils/delay';
import { entrenamientosMock } from './entrenamientos';

const apiGraphQL = graphql.link('*/api/graphql');

export function crearHandlers({
  latencia = 0,
  simularError = () => false,
} = {}) {
  return [
    // API REST
    http.get('*/api/entrenamientos', async () => {
      if (latencia > 0) {
        await delay(latencia);
      }

      if (simularError('rest')) {
        return HttpResponse.json(
          { error: 'Error REST simulado' },
          { status: 500 }
        );
      }

      const entrenamientos = entrenamientosMock.map(
        ({ id, titulo, duracion, categoria }) => ({
          id,
          titulo,
          duracion,
          categoria,
        })
      );

      return HttpResponse.json(entrenamientos);
    }),

    // API GraphQL
    apiGraphQL.query(
      'DetalleEntrenamiento',
      async ({ variables }) => {
        if (latencia > 0) {
          await delay(latencia);
        }

        if (simularError('graphql')) {
          return HttpResponse.json({
            errors: [
              {
                message: 'Error GraphQL simulado',
              },
            ],
          });
        }

        const entrenamiento = entrenamientosMock.find(
          (item) => item.id === variables.id
        );

        if (!entrenamiento) {
          return HttpResponse.json({
            data: {
              entrenamiento: null,
            },
            errors: [
              {
                message: 'Entrenamiento no encontrado.',
                extensions: {
                  code: 'NOT_FOUND',
                },
              },
            ],
          });
        }

        return HttpResponse.json({
          data: {
            entrenamiento,
          },
        });
      }
    ),
  ];
}