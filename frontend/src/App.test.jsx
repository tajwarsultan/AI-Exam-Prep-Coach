import { describe, expect, test } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders InputPage by default', () => {
    render(<App />);
    const headingElement = screen.getByText(/AI Study Planner/i);
    expect(headingElement).toBeInTheDocument();
  });

  test('renders create personalized revision schedule text', () => {
    render(<App />);
    const messageElement = screen.getByText(/Create your personalized revision schedule/i);
    expect(messageElement).toBeInTheDocument();
  });
});