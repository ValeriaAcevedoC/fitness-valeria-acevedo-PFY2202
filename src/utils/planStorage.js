import { esEntrenamiento } from './validaciones';

const CLAVE_PLAN = 'activafit-plan';

export function leerPlan(almacenamiento) {
  try {
    const storage = almacenamiento ?? window.localStorage;

    const datos = storage.getItem(CLAVE_PLAN);

    if (!datos) {
      return [];
    }

    const plan = JSON.parse(datos);

    if (!Array.isArray(plan)) {
      return [];
    }

    return plan.filter(
      (item) =>
        esEntrenamiento(item) &&
        typeof item.completado === 'boolean'
    );
  } catch {
    return [];
  }
}

export function guardarPlan(plan, almacenamiento) {
  try {
    const storage = almacenamiento ?? window.localStorage;

    storage.setItem(
      CLAVE_PLAN,
      JSON.stringify(plan)
    );

    return true;
  } catch {
    return false;
  }
}