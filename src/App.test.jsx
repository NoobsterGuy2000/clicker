import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('increments the click count when the circle is clicked', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByRole('heading', { name: /0 clicks/i })).toBeDefined();

  await user.click(screen.getByRole('button', { name: /add one click/i }));

  expect(screen.getByRole('heading', { name: /1 click/i })).toBeDefined();
});
