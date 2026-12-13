import {
  describe,
  test,
  expect,
} from '@jest/globals';

import {
  render,
  screen,
  within,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

import { http, HttpResponse } from 'msw/http';
import { graphql } from 'msw/graphql';

import App from '../App';
import { crearCache } from '../cache/crearCache';
import { server } from '../mocks/server';
import { entrenamientosMock } from '../mocks/entrenamientos';

const apiGraphQL = graphql.link('*/api/graphql');

function renderizarAplicacion(ruta = '/') {
  const usuario = userEvent.setup();

  const vista = render(
    <MemoryRouter initialEntries={[ruta]}>
      <App
        cacheEntrenamientos={crearCache()}
        cacheDetalle={crearCache()}
      />
    </MemoryRouter>
  );

  return {
    usuario,
    ...vista,
  };
}

/* Navegación principal */

describe('Navegación de ActivaFit', () => {
  test('muestra el inicio y permite explorar entrenamientos', async () => {
    const { usuario } = renderizarAplicacion();

    expect(
      screen.getByRole('heading', {
        name: 'Supera tus límites con ActivaFit',
      })
    ).toBeInTheDocument();

    const navegacion = screen.getByRole(
      'navigation',
      { name: 'Navegación principal' }
    );

    expect(
      within(navegacion).getByRole('link', {
        name: 'Mi plan',
      })
    ).toBeInTheDocument();

    await usuario.click(
      screen.getByRole('link', {
        name: 'Explorar entrenamientos',
      })
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Cardio inicial',
      })
    ).toBeInTheDocument();
  });

  test('controla rutas inexistentes y permite regresar al inicio', async () => {
    const { usuario } =
      renderizarAplicacion('/ruta-inexistente');

    expect(
      screen.getByRole('heading', {
        name: 'Página no encontrada',
      })
    ).toBeInTheDocument();

    await usuario.click(
      screen.getByRole('link', {
        name: 'Volver al inicio',
      })
    );

    expect(
      screen.getByRole('heading', {
        name: 'Supera tus límites con ActivaFit',
      })
    ).toBeInTheDocument();
  });
});

/* Listado REST */

describe('Página de entrenamientos', () => {
  test('muestra los entrenamientos y permite filtrar por categoría', async () => {
    const { usuario } =
      renderizarAplicacion('/entrenamientos');

    await screen.findByRole('heading', {
      name: 'Cardio inicial',
    });

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(6);

    const filtro = screen.getByRole('combobox', {
      name: 'Filtrar por categoría',
    });

    await usuario.selectOptions(filtro, 'Cardio');

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(2);

    expect(
      screen.queryByRole('heading', {
        name: 'Fuerza de tren superior',
      })
    ).not.toBeInTheDocument();

    await usuario.selectOptions(filtro, 'Fuerza');

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(2);

    await usuario.selectOptions(
      filtro,
      'Flexibilidad'
    );

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(2);

    await usuario.selectOptions(filtro, 'Todas');

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(6);
  });

  test('muestra un mensaje cuando no hay entrenamientos', async () => {
    server.use(
      http.get('*/api/entrenamientos', () =>
        HttpResponse.json([])
      )
    );

    renderizarAplicacion('/entrenamientos');

    expect(
      await screen.findByText(
        'No hay entrenamientos disponibles.'
      )
    ).toBeInTheDocument();

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0);
  });

  test('muestra un error REST y permite recuperarse', async () => {
    server.use(
      http.get('*/api/entrenamientos', () =>
        HttpResponse.json(
          { error: 'Error simulado' },
          { status: 500 }
        )
      )
    );

    const { usuario } =
      renderizarAplicacion('/entrenamientos');

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent(
      'El servidor presenta problemas. Intenta nuevamente.'
    );

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      })
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Cardio inicial',
      })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument();
  });
});

/* Detalle GraphQL */

describe('Página de detalle del entrenamiento', () => {
  test('permite navegar al detalle y consultar sus ejercicios', async () => {
    const { usuario } =
      renderizarAplicacion('/entrenamientos');

    const enlace = await screen.findByRole(
      'link',
      { name: 'Ver detalle de Cardio inicial' }
    );

    await usuario.click(enlace);

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Cardio inicial',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText('30 min')
    ).toBeInTheDocument();

    expect(
      screen.getByText('220 kcal')
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Saltos de tijera',
      })
    ).toBeInTheDocument();

    expect(
      screen.getAllByRole('article')
    ).toHaveLength(3);

    expect(
      screen.getByText(
        'Repeticiones o tiempo: 20 repeticiones'
      )
    ).toBeInTheDocument();

    await usuario.click(
      screen.getByRole('link', {
        name: /volver a entrenamientos/i,
      })
    );

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Entrenamientos',
      })
    ).toBeInTheDocument();

    await screen.findByRole('heading', {
      name: 'Cardio inicial',
    });
  });

  test('muestra un error GraphQL y permite reintentar', async () => {
    server.use(
      apiGraphQL.query(
        'DetalleEntrenamiento',
        () =>
          HttpResponse.json({
            errors: [
              {
                message: 'Error interno simulado',
              },
            ],
          })
      )
    );

    const { usuario } =
      renderizarAplicacion('/entrenamientos/1');

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent(
      'No fue posible obtener el detalle del entrenamiento.'
    );

    server.resetHandlers();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      })
    );

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Cardio inicial',
      })
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('alert')
    ).not.toBeInTheDocument();
  });

  test('muestra un mensaje cuando el entrenamiento no existe', async () => {
    renderizarAplicacion('/entrenamientos/999');

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent(
      'El entrenamiento solicitado no existe.'
    );
  });

  test('controla un entrenamiento sin ejercicios', async () => {
    server.use(
      apiGraphQL.query(
        'DetalleEntrenamiento',
        () =>
          HttpResponse.json({
            data: {
              entrenamiento: {
                ...entrenamientosMock[0],
                ejercicios: [],
              },
            },
          })
      )
    );

    renderizarAplicacion('/entrenamientos/1');

    expect(
      await screen.findByText(
        'No hay ejercicios disponibles.'
      )
    ).toBeInTheDocument();

    expect(
      screen.queryAllByRole('article')
    ).toHaveLength(0);
  });
});

/* Registro y seguimiento del plan personal */

describe('Página Mi plan de entrenamiento', () => {
  test('muestra el plan vacío y permite explorar rutinas', async () => {
    const { usuario } =
      renderizarAplicacion('/mi-plan');

    expect(
      screen.getByRole('heading', {
        name: 'Tu plan está vacío',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('progressbar')
    ).toHaveAttribute('value', '0');

    await usuario.click(
      screen.getByRole('link', {
        name: 'Explorar entrenamientos',
      })
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Cardio inicial',
      })
    ).toBeInTheDocument();
  });

  test('permite registrar, completar y eliminar entrenamientos', async () => {
    const { usuario } =
      renderizarAplicacion('/entrenamientos/1');

    await usuario.click(
      await screen.findByRole('button', {
        name: 'Agregar a mi plan',
      })
    );

    expect(
      screen.getByRole('button', {
        name: 'Entrenamiento agregado',
      })
    ).toBeDisabled();

    expect(
      screen.getByText(
        'Este entrenamiento forma parte de tu plan personal.'
      )
    ).toBeInTheDocument();

    await usuario.click(
      screen.getByRole('link', {
        name: 'Ver mi plan',
      })
    );

    expect(
      screen.getByRole('heading', {
        name: 'Cardio inicial',
      })
    ).toBeInTheDocument();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Marcar completado: Cardio inicial',
      })
    );

    expect(
      screen.getByRole('progressbar')
    ).toHaveAttribute('value', '100');

    expect(
      screen.getByText(
        '1 de 1 entrenamientos completados'
      )
    ).toBeInTheDocument();

    await usuario.click(
      screen.getByRole('button', {
        name: 'Marcar pendiente: Cardio inicial',
      })
    );

    expect(
      screen.getByRole('progressbar')
    ).toHaveAttribute('value', '0');

    await usuario.click(
      screen.getByRole('button', {
        name: 'Eliminar Cardio inicial',
      })
    );

    expect(
      screen.getByRole('heading', {
        name: 'Tu plan está vacío',
      })
    ).toBeInTheDocument();
  });

  test('conserva el plan y el progreso al volver a iniciar la aplicación', async () => {
    const { usuario, unmount } =
      renderizarAplicacion('/entrenamientos/1');

    await usuario.click(
      await screen.findByRole('button', {
        name: 'Agregar a mi plan',
      })
    );

    await usuario.click(
      screen.getByRole('link', {
        name: 'Ver mi plan',
      })
    );

    await usuario.click(
      screen.getByRole('button', {
        name: 'Marcar completado: Cardio inicial',
      })
    );

    unmount();

    renderizarAplicacion('/mi-plan');

    expect(
      screen.getByRole('heading', {
        name: 'Cardio inicial',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('progressbar')
    ).toHaveAttribute('value', '100');

    expect(
      screen.getByRole('button', {
        name: 'Marcar pendiente: Cardio inicial',
      })
    ).toBeInTheDocument();
  });
});