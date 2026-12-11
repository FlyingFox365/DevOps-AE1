import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const mockSignIn = jest.fn();
jest.mock('next-auth/react', () => ({
  signIn: (...a) => mockSignIn(...a),
  signOut: jest.fn(),
  useSession: () => ({ data: null, status: 'unauthenticated' }),
}));
jest.mock('@/app/components/theme-provider', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: jest.fn() }),
}));

import SignIn from '../../app/guest-only-pages/signIn-page/page.js';

const emailInput = () => document.querySelector('input[type="email"]');
const passwordInput = () => document.querySelector('input[type="password"]');

describe('Sign-in page', () => {
  beforeEach(() => mockSignIn.mockReset());

  it('renders the form and the links to sign-up and reset', () => {
    render(<SignIn />);
    expect(emailInput()).toBeInTheDocument();
    expect(passwordInput()).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
    expect(document.querySelector('a[href="/guest-only-pages/signUp-page"]')).toBeInTheDocument();
    expect(document.querySelector('a[href="/guest-only-pages/reset-page"]')).toBeInTheDocument();
  });

  it('shows required-field messages and does not call signIn when empty', async () => {
    render(<SignIn />);
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));
    expect(await screen.findByText(/email address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    expect(mockSignIn).not.toHaveBeenCalled();
  });

  it('calls signIn with the credentials provider and redirect:false', async () => {
    mockSignIn.mockResolvedValue({ error: 'CredentialsSignin' });
    render(<SignIn />);
    await userEvent.type(emailInput(), 'user1@example.com');
    await userEvent.type(passwordInput(), 'pass123');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() => expect(mockSignIn).toHaveBeenCalledTimes(1));
    expect(mockSignIn).toHaveBeenCalledWith('credentials', {
      email: 'user1@example.com',
      password: 'pass123',
      redirect: false,
    });
  });

  it('does not navigate away when the login fails', async () => {
    mockSignIn.mockResolvedValue({ error: 'CredentialsSignin' });
    render(<SignIn />);
    await userEvent.type(emailInput(), 'user1@example.com');
    await userEvent.type(passwordInput(), 'wrong');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));
    await waitFor(() => expect(mockSignIn).toHaveBeenCalled());
    expect(window.location.pathname).toBe('/');
  });
});
