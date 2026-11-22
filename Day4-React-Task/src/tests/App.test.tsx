
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Student Management System', () => {

  it('shows validation errors when form is empty', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole('button', {
      name: /add student/i,
    }));

    expect(
      screen.getByText('Student name is required')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Email is required')
    ).toBeInTheDocument();
  });

  it('shows an error for invalid email', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByLabelText('Student Name'),
      'Rahul'
    );

    await user.type(
      screen.getByLabelText('Email'),
      'invalidemail'
    );

    await user.click(screen.getByRole('button', {
      name: /add student/i,
    }));

    expect(
      screen.getByText('Please enter a valid email')
    ).toBeInTheDocument();
  });

  it('adds a student when valid details are entered', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByLabelText('Student Name'),
      'Sneha'
    );

    await user.type(
      screen.getByLabelText('Email'),
      'sneha@gmail.com'
    );

    await user.click(screen.getByRole('button', {
      name: /add student/i,
    }));

    expect(screen.getByText('Sneha')).toBeInTheDocument();
    expect(
      screen.getByText('sneha@gmail.com')
    ).toBeInTheDocument();
  });

  it('filters students using the search field', async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.type(
      screen.getByLabelText('Search Students'),
      'Rahul'
    );

    expect(screen.getByText('Rahul Sharma')).toBeInTheDocument();
    expect(screen.queryByText('Priya Patil')).not.toBeInTheDocument();
  });

});
