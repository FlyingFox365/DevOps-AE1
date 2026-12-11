import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

jest.mock('@/app/components/theme-provider', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: jest.fn() }),
}));
jest.mock('next-auth/react', () => ({
  useSession: () => ({ data: null, status: 'unauthenticated' }),
  signIn: jest.fn(), signOut: jest.fn(),
}));

import SignUp from '../../app/guest-only-pages/signUp-page/page.js';

const field = (type) => document.querySelector(`input[type="${type}"]`);
const submit = () => screen.getByRole('button', { name: /sign up|create|register|submit/i });

describe('Sign-up page validation', () => {
  it('requires email, username and password', async () => {
    render(<SignUp />);
    await userEvent.click(submit());
    expect(await screen.findByText(/email address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/username is required/i)).toBeInTheDocument();
    expect(screen.getByText(/password is required/i)).toBeInTheDocument();
  });

  it('rejects a username that is too short or starts with a digit', async () => {
    render(<SignUp />);
    await userEvent.type(field('email'), 'a@x.com');
    await userEvent.type(document.querySelector('input[type="text"]'), '1abc');
    await userEvent.type(field('password'), 'Passw0rd!');
    await userEvent.click(submit());
    expect(await screen.findByText(/minimum 8 characters needed, using only letters or numbers/i)).toBeInTheDocument();
  });

  it('rejects a password without upper, lower and special characters', async () => {
    render(<SignUp />);
    await userEvent.type(field('email'), 'a@x.com');
    await userEvent.type(document.querySelector('input[type="text"]'), 'ValidName1');
    await userEvent.type(field('password'), 'alllowercase');
    await userEvent.click(submit());
    expect(await screen.findByText(/one lowercase, uppercase and special character/i)).toBeInTheDocument();
  });

  it('shows no validation messages for valid input', async () => {
    render(<SignUp />);
    await userEvent.type(field('email'), 'a@x.com');
    await userEvent.type(document.querySelector('input[type="text"]'), 'ValidName1');
    await userEvent.type(field('password'), 'Passw0rd!');
    await userEvent.click(submit());
    expect(screen.queryByText(/is required/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/minimum 8 characters/i)).not.toBeInTheDocument();
  });
});
