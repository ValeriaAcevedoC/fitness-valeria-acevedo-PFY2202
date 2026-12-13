import '@testing-library/jest-dom';

import {
  beforeAll,
  afterEach,
  afterAll,
} from '@jest/globals';

import { cleanup } from '@testing-library/react';
import { server } from '../mocks/server';

beforeAll(() => {
  server.listen({
    onUnhandledFrame: 'error',
  });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
  window.localStorage.clear();
});

afterAll(() => {
  server.close();
});