import { describe, test, expect } from '@jest/globals';

import {
  formatearDuracion,
  formatearCalorias,
  formatearRepeticiones,
} from '../utils/formatos';

describe('Funciones de formato', () => {
  test('formatea la duración en minutos', () => {
    expect(formatearDuracion(30)).toBe('30 min');
  });

  test('formatea las calorías', () => {
    expect(formatearCalorias(220)).toBe('220 kcal');
  });

  test('formatea las repeticiones numéricas', () => {
    expect(formatearRepeticiones('20')).toBe(
      '20 repeticiones'
    );
  });

  test('mantiene el formato de ejercicios por tiempo', () => {
    expect(formatearRepeticiones('60 segundos')).toBe(
      '60 segundos'
    );
  });
});