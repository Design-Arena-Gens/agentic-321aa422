import { render, screen } from '@testing-library/react';
import Home from '../app/page';

describe('Home', () => {
  test('renders primary greeting', () => {
    render(<Home />);
    expect(screen.getByText(/You're in/i)).toBeInTheDocument();
  });

  test('lists next steps keywords', () => {
    render(<Home />);
    ['imagine', 'design', 'deploy', 'iterate', 'thrive'].forEach((word) => {
      expect(screen.getAllByText(new RegExp(word, 'i'))[0]).toBeInTheDocument();
    });
  });
});
