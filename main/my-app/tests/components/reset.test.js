import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Reset from '../../app/guest-only-pages/reset-page/page.js';

describe('Reset page', () => {
  it('asks for an email or username when both are empty', async () => {
    render(<Reset />);
    await userEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(await screen.findByText(/please provide your email address or username/i)).toBeInTheDocument();
  });

  it('accepts an email on its own', async () => {
    render(<Reset />);
    await userEvent.type(document.querySelector('input[type="email"]'), 'a@x.com');
    await userEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.queryByText(/please provide your email address or username/i)).not.toBeInTheDocument();
  });
});
