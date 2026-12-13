import { setupWorker } from 'msw/browser';
import { crearHandlers } from './handlers';

const latencia = Number(
  import.meta.env.VITE_MOCK_DELAY_MS ?? 300
);

function simularError(api) {
  return (
    import.meta.env.MODE === 'e2e' &&
    window.sessionStorage.getItem(
      `activafit-error-${api}`
    ) === '1'
  );
}

export const worker = setupWorker(
  ...crearHandlers({
    latencia,
    simularError,
  })
);