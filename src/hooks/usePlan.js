import { useContext } from 'react';
import { PlanContext } from '../context/PlanContext';

export function usePlan() {
  const contexto = useContext(PlanContext);

  if (contexto === null) {
    throw new Error(
      'usePlan debe utilizarse dentro de PlanProvider.'
    );
  }

  return contexto;
}