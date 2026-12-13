import {
  describe,
  test,
  expect,
  jest,
} from '@jest/globals';

import {
  render,
  screen,
} from '@testing-library/react';

import userEvent from '@testing-library/user-event';

import EstadoConsulta from '../components/EstadoConsulta';

describe('Componente EstadoConsulta', () => {
  test('muestra el estado de carga', () => {
    render(
      <EstadoConsulta
        cargando={true}
        error={null}
        reintentar={jest.fn()}
      />
    );

    expect(
      screen.getByRole('status')
    ).toHaveTextContent('Cargando información...');
  });

  test('muestra un mensaje de error', () => {
    render(
      <EstadoConsulta
        cargando={false}
        error="No fue posible conectar con el servidor."
        reintentar={jest.fn()}
      />
    );

    expect(
      screen.getByRole('alert')
    ).toHaveTextContent(
      'No fue posible conectar con el servidor.'
    );
  });

  test('permite reintentar una petición fallida', async () => {
    const usuario = userEvent.setup();
    const reintentar = jest.fn();

    render(
      <EstadoConsulta
        cargando={false}
        error="Error de conexión."
        reintentar={reintentar}
      />
    );

    await usuario.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      })
    );

    expect(reintentar).toHaveBeenCalledTimes(1);
  });

  test('no muestra contenido si no hay carga ni error', () => {
    const { container } = render(
      <EstadoConsulta
        cargando={false}
        error={null}
        reintentar={jest.fn()}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });
});