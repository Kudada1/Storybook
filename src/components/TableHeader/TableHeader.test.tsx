import React from 'react';
import { render, screen } from '@testing-library/react';
import TableHeader from './TableHeader';

test('renders the TableHeader component with children', () => {
  render(
    <TableHeader>
      <tr>
        <th>Test Header</th>
      </tr>
    </TableHeader>
  );
  expect(screen.getByText('Test Header')).toBeInTheDocument();
});

test('TableHeader component is visible', () => {
  render(
    <TableHeader>
      <tr>
        <th>Visible Header</th>
      </tr>
    </TableHeader>
  );
  const headerElement = screen.getByText('Visible Header');
  expect(headerElement).toBeVisible();
});

test('TableHeader component applies disabled styles', () => {
  render(
    <TableHeader disabled={true}>
      <tr>
        <th>Disabled Header</th>
      </tr>
    </TableHeader>
  );
  const headerElement = screen.getByText('Disabled Header').parentElement?.parentElement;
  expect(headerElement).toHaveStyle('cursor: not-allowed');
  expect(headerElement).toHaveStyle('opacity: 0.6');
});