import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AI Study Planner heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/AI Study Planner/i);
  expect(headingElement).toBeInTheDocument();
});

test('renders project structure message', () => {
  render(<App />);
  const messageElement = screen.getByText(/Project structure initialized/i);
  expect(messageElement).toBeInTheDocument();
});