import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('Verifica que el titulo existe', () => {
  render(<App />);
  // Cambia "Rick" por algo que realmente este en tu App.js
  const linkElement = screen.getByText(/Rick/i);
  expect(linkElement).toBeInTheDocument();
});