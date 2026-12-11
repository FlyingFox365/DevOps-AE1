import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const push = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));
jest.mock('../../app/components/theme-provider', () => ({
  useTheme: () => ({ theme: 'light', toggleTheme: jest.fn() }),
}));

import SearchBar from '../../app/components/search-bar.js';

describe('SearchBar', () => {
  beforeEach(() => push.mockReset());

  it('has the "Find Your Next Meal" placeholder', () => {
    render(<SearchBar />);
    expect(screen.getByPlaceholderText('Find Your Next Meal')).toBeInTheDocument();
  });

  it('navigates to the search page with the encoded term', async () => {
    render(<SearchBar />);
    await userEvent.type(screen.getByPlaceholderText('Find Your Next Meal'), 'mac & cheese');
    await userEvent.click(screen.getByRole('button'));
    expect(push).toHaveBeenCalledWith('/recipe-search/' + encodeURIComponent('mac & cheese'));
  });
});
