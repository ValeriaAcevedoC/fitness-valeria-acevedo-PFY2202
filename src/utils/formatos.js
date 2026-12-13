export function formatearDuracion(minutos) {
  return `${minutos} min`;
}

export function formatearCalorias(calorias) {
  return `${calorias} kcal`;
}

export function formatearRepeticiones(repeticiones) {
  return /^\d+$/.test(repeticiones)
    ? `${repeticiones} repeticiones`
    : repeticiones;
}