import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { expect, test } from 'vitest';
import App from './App.jsx';

const tickets = [{ id: 'BUG 7/a?', title: 'Broken export', status: 'Open' }];

test('opens a ticket from the list and navigates back', async () => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={['/ticket']}>
      <App tickets={tickets} />
    </MemoryRouter>
  );

  const link = screen.getByRole('link', { name: /broken export/i });
  expect(link).toHaveAttribute('href', '/ticket/BUG%207%2Fa%3F');

  await user.click(link);
  expect(screen.getByRole('heading', { name: 'Broken export' })).toBeInTheDocument();
  expect(screen.getByText('Status: Open')).toBeInTheDocument();

  await user.click(screen.getByRole('link', { name: 'Back to tickets' }));
  expect(screen.getByRole('heading', { name: 'Tickets' })).toBeInTheDocument();
});
