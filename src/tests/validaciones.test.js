import { describe, test, expect } from '@jest/globals';

import {
  esEntrenamiento,
  esListadoEntrenamientos,
  esEjercicio,
  esDetalleEntrenamiento,
} from '../utils/validaciones';

const entrenamiento = {
  id: '1',
  titulo: 'Cardio inicial',
  duracion: 30,
  categoria: 'Cardio',
};

const ejercicio = {
  nombre: 'Saltos de tijera',
  series: 3,
  repeticiones: '20',
};

const detalle = {
  ...entrenamiento,
  calorias: 220,
  ejercicios: [ejercicio],
};

describe('Validación de entrenamientos', () => {
  test('acepta un entrenamiento válido', () => {
    expect(esEntrenamiento(entrenamiento)).toBe(true);
  });

  test('rechaza un entrenamiento nulo', () => {
    expect(esEntrenamiento(null)).toBe(false);
  });

  test.each([
    ['id', ''],
    ['titulo', '   '],
    ['duracion', -10],
    ['duracion', 2.5],
    ['categoria', null],
  ])('rechaza el campo inválido %s con valor %p', (campo, valor) => {
    expect(
      esEntrenamiento({
        ...entrenamiento,
        [campo]: valor,
      })
    ).toBe(false);
  });
});

describe('Validación del listado REST', () => {
  test('acepta un listado válido', () => {
    expect(
      esListadoEntrenamientos([entrenamiento])
    ).toBe(true);
  });

  test('acepta un listado vacío', () => {
    expect(esListadoEntrenamientos([])).toBe(true);
  });

  test('rechaza una respuesta que no es un arreglo', () => {
    expect(esListadoEntrenamientos({})).toBe(false);
  });

  test('rechaza un listado con elementos inválidos', () => {
    expect(
      esListadoEntrenamientos([entrenamiento, null])
    ).toBe(false);
  });
});

describe('Validación de ejercicios', () => {
  test('acepta un ejercicio válido', () => {
    expect(esEjercicio(ejercicio)).toBe(true);
  });

  test.each([
    ['nombre', ''],
    ['series', 0],
    ['repeticiones', null],
  ])('rechaza el campo inválido %s', (campo, valor) => {
    expect(
      esEjercicio({
        ...ejercicio,
        [campo]: valor,
      })
    ).toBe(false);
  });
});

describe('Validación del detalle GraphQL', () => {
  test('acepta un detalle válido', () => {
    expect(esDetalleEntrenamiento(detalle)).toBe(true);
  });

  test('rechaza un detalle nulo', () => {
    expect(esDetalleEntrenamiento(null)).toBe(false);
  });

  test.each([
    ['calorias', -20],
    ['calorias', '220'],
    ['ejercicios', null],
    ['ejercicios', [{}]],
  ])('rechaza el campo inválido %s con valor %p', (campo, valor) => {
    expect(
      esDetalleEntrenamiento({
        ...detalle,
        [campo]: valor,
      })
    ).toBe(false);
  });

  test('acepta un detalle sin ejercicios', () => {
    expect(
      esDetalleEntrenamiento({
        ...detalle,
        ejercicios: [],
      })
    ).toBe(true);
  });
});