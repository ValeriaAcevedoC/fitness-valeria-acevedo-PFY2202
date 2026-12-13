import {
  describe,
  test,
  expect,
  jest,
} from '@jest/globals';

import {
  renderHook,
  act,
} from '@testing-library/react';

import PlanProvider from '../context/PlanProvider';
import { usePlan } from '../hooks/usePlan';

import {
  leerPlan,
  guardarPlan,
} from '../utils/planStorage';

const CLAVE_PLAN = 'activafit-plan';

const cardio = {
  id: '1',
  titulo: 'Cardio inicial',
  categoria: 'Cardio',
  duracion: 30,
};

const fuerza = {
  id: '2',
  titulo: 'Fuerza de tren superior',
  categoria: 'Fuerza',
  duracion: 45,
};

const cardioPendiente = {
  ...cardio,
  completado: false,
};

const fuerzaPendiente = {
  ...fuerza,
  completado: false,
};

function crearAlmacenamiento(inicial = {}) {
  const datos = new Map(Object.entries(inicial));

  return {
    getItem: jest.fn(
      (clave) => datos.get(clave) ?? null
    ),

    setItem: jest.fn((clave, valor) => {
      datos.set(clave, valor);
    }),
  };
}

function renderizarPlan(almacenamiento) {
  function Proveedor({ children }) {
    return (
      <PlanProvider almacenamiento={almacenamiento}>
        {children}
      </PlanProvider>
    );
  }

  return renderHook(() => usePlan(), {
    wrapper: Proveedor,
  });
}

/* Pruebas del almacenamiento */

describe('Almacenamiento del plan personal', () => {
  test('devuelve un plan vacío cuando no existen datos', () => {
    const almacenamiento = crearAlmacenamiento();

    expect(
      leerPlan(almacenamiento)
    ).toEqual([]);
  });

  test('recupera los entrenamientos válidos', () => {
    const almacenamiento = crearAlmacenamiento({
      [CLAVE_PLAN]: JSON.stringify([
        cardioPendiente,
        fuerzaPendiente,
      ]),
    });

    expect(
      leerPlan(almacenamiento)
    ).toEqual([
      cardioPendiente,
      fuerzaPendiente,
    ]);
  });

  test('descarta entrenamientos con datos inválidos', () => {
    const almacenamiento = crearAlmacenamiento({
      [CLAVE_PLAN]: JSON.stringify([
        cardioPendiente,
        null,
        {
          ...fuerza,
          completado: 'pendiente',
        },
      ]),
    });

    expect(
      leerPlan(almacenamiento)
    ).toEqual([cardioPendiente]);
  });

  test('controla información JSON dañada', () => {
    const almacenamiento = crearAlmacenamiento({
      [CLAVE_PLAN]: 'JSON incorrecto',
    });

    expect(
      leerPlan(almacenamiento)
    ).toEqual([]);
  });

  test('rechaza información que no corresponde a un arreglo', () => {
    const almacenamiento = crearAlmacenamiento({
      [CLAVE_PLAN]: JSON.stringify(cardio),
    });

    expect(
      leerPlan(almacenamiento)
    ).toEqual([]);
  });

  test('controla errores al leer el almacenamiento', () => {
    const almacenamiento = {
      getItem: jest.fn(() => {
        throw new Error('Acceso denegado');
      }),
    };

    expect(
      leerPlan(almacenamiento)
    ).toEqual([]);
  });

  test('guarda correctamente el plan personal', () => {
    const almacenamiento = crearAlmacenamiento();

    const resultado = guardarPlan(
      [cardioPendiente],
      almacenamiento
    );

    expect(resultado).toBe(true);

    expect(
      almacenamiento.setItem
    ).toHaveBeenCalledWith(
      CLAVE_PLAN,
      JSON.stringify([cardioPendiente])
    );

    expect(
      leerPlan(almacenamiento)
    ).toEqual([cardioPendiente]);
  });

  test('controla errores al guardar el plan', () => {
    const almacenamiento = {
      setItem: jest.fn(() => {
        throw new Error('Almacenamiento no disponible');
      }),
    };

    expect(
      guardarPlan([cardioPendiente], almacenamiento)
    ).toBe(false);
  });

  test('utiliza localStorage cuando no se proporciona otro almacenamiento', () => {
    expect(
      guardarPlan([cardioPendiente])
    ).toBe(true);

    expect(leerPlan()).toEqual([
      cardioPendiente,
    ]);

    expect(
      JSON.parse(
        window.localStorage.getItem(CLAVE_PLAN)
      )
    ).toEqual([cardioPendiente]);
  });
});

/* Pruebas del contexto y del hook usePlan */

describe('Contexto del plan personal', () => {
  test('recupera el plan guardado al inicializarse', () => {
    const almacenamiento = crearAlmacenamiento({
      [CLAVE_PLAN]: JSON.stringify([
        cardioPendiente,
      ]),
    });

    const { result } = renderizarPlan(
      almacenamiento
    );

    expect(result.current.plan).toEqual([
      cardioPendiente,
    ]);
  });

  test('registra un entrenamiento y lo guarda', () => {
    const almacenamiento = crearAlmacenamiento();

    const { result } = renderizarPlan(
      almacenamiento
    );

    expect(result.current.plan).toEqual([]);

    act(() => {
      result.current.agregarEntrenamiento({
        ...cardio,
        calorias: 220,
        ejercicios: [],
      });
    });

    expect(result.current.plan).toEqual([
      cardioPendiente,
    ]);

    expect(
      leerPlan(almacenamiento)
    ).toEqual([cardioPendiente]);
  });

  test('impide registrar entrenamientos duplicados', () => {
    const almacenamiento = crearAlmacenamiento();

    const { result } = renderizarPlan(
      almacenamiento
    );

    act(() => {
      result.current.agregarEntrenamiento(cardio);
      result.current.agregarEntrenamiento(cardio);
    });

    expect(result.current.plan).toHaveLength(1);
  });

  test('permite completar y volver a dejar pendiente un entrenamiento', () => {
    const almacenamiento = crearAlmacenamiento({
      [CLAVE_PLAN]: JSON.stringify([
        cardioPendiente,
        fuerzaPendiente,
      ]),
    });

    const { result } = renderizarPlan(
      almacenamiento
    );

    act(() => {
      result.current.alternarCompletado('1');
    });

    expect(result.current.plan).toEqual([
      {
        ...cardioPendiente,
        completado: true,
      },
      fuerzaPendiente,
    ]);

    expect(
      leerPlan(almacenamiento)[0].completado
    ).toBe(true);

    act(() => {
      result.current.alternarCompletado('1');
    });

    expect(result.current.plan[0].completado)
      .toBe(false);
  });

  test('elimina únicamente el entrenamiento seleccionado', () => {
    const almacenamiento = crearAlmacenamiento({
      [CLAVE_PLAN]: JSON.stringify([
        cardioPendiente,
        fuerzaPendiente,
      ]),
    });

    const { result } = renderizarPlan(
      almacenamiento
    );

    act(() => {
      result.current.eliminarEntrenamiento('1');
    });

    expect(result.current.plan).toEqual([
      fuerzaPendiente,
    ]);

    expect(
      leerPlan(almacenamiento)
    ).toEqual([fuerzaPendiente]);
  });

  test('mantiene el plan en memoria si falla el almacenamiento', () => {
    const advertencia = jest
      .spyOn(console, 'warn')
      .mockImplementation(() => {});

    const almacenamiento = {
      getItem: jest.fn(() => null),

      setItem: jest.fn(() => {
        throw new Error('Almacenamiento bloqueado');
      }),
    };

    const { result } = renderizarPlan(
      almacenamiento
    );

    act(() => {
      result.current.agregarEntrenamiento(cardio);
    });

    expect(result.current.plan).toEqual([
      cardioPendiente,
    ]);

    expect(advertencia).toHaveBeenCalledWith(
      'No fue posible guardar el plan de entrenamiento.'
    );
  });

  test('rechaza el uso del hook fuera del proveedor', () => {
    expect(() => {
      renderHook(() => usePlan());
    }).toThrow(
      'usePlan debe utilizarse dentro de PlanProvider.'
    );
  });
});