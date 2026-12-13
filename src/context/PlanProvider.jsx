import { useState, useEffect } from 'react';

import { PlanContext } from './PlanContext';

import {
  leerPlan,
  guardarPlan,
} from '../utils/planStorage';

export default function PlanProvider({
  children,
  almacenamiento,
}) {
  const [plan, setPlan] = useState(
    () => leerPlan(almacenamiento)
  );

  useEffect(() => {
    const guardado = guardarPlan(
      plan,
      almacenamiento
    );

    if (!guardado) {
      console.warn(
        'No fue posible guardar el plan de entrenamiento.'
      );
    }
  }, [plan, almacenamiento]);

  function agregarEntrenamiento(entrenamiento) {
    setPlan((anterior) => {
      const existe = anterior.some(
        (item) => item.id === entrenamiento.id
      );

      if (existe) {
        return anterior;
      }

      return [
        ...anterior,
        {
          id: entrenamiento.id,
          titulo: entrenamiento.titulo,
          categoria: entrenamiento.categoria,
          duracion: entrenamiento.duracion,
          completado: false,
        },
      ];
    });
  }

  function alternarCompletado(id) {
    setPlan((anterior) =>
      anterior.map((item) =>
        item.id === id
          ? {
              ...item,
              completado: !item.completado,
            }
          : item
      )
    );
  }

  function eliminarEntrenamiento(id) {
    setPlan((anterior) =>
      anterior.filter((item) => item.id !== id)
    );
  }

  return (
    <PlanContext.Provider
      value={{
        plan,
        agregarEntrenamiento,
        alternarCompletado,
        eliminarEntrenamiento,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}