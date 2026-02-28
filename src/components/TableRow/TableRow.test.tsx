import React from 'react';
import { render, screen } from '@testing-library/react';
import TableRow from './TableRow';

test('renders the TableRow component with children', () => {
  render(
    <TableRow>
      <td>Test Cell</td>
    </TableRow>
  );
  expect(screen.getByText('Test Cell')).toBeInTheDocument();
});

test('TableRow component is visible', () => {
  render(
    <TableRow>
      <td>Visible Cell</td>
    </TableRow>
  );
  const rowElement = screen.getByText('Visible Cell');
  expect(rowElement).toBeVisible();
});

test('TableRow component applies disabled styles', () => {
  render(
    <TableRow disabled={true}>
      <td>Disabled Cell</td>
    </TableRow>
  );
  const rowElement = screen.getByText('Disabled Cell').parentElement;
  expect(rowElement).toHaveStyle('cursor: not-allowed');
  expect(rowElement).toHaveStyle('opacity: 0.6');
});