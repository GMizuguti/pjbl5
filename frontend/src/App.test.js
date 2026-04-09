import { render, screen } from '@testing-library/react';

jest.mock('axios', () => ({
  create: jest.fn(() => jest.fn(() => Promise.resolve({ data: [] }))),
}));

import App from './App';

afterEach(() => {
  jest.resetAllMocks();
});

test('renders catalog title', async () => {
  render(<App />);
  expect(await screen.findByText(/catalogo de jogos/i)).toBeInTheDocument();
});
