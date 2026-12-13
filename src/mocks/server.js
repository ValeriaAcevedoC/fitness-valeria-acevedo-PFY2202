import { setupServer } from 'msw/node';
import { crearHandlers } from './handlers';

export const server = setupServer(
  ...crearHandlers({ latencia: 0 })
);