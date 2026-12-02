import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import EmptyState from '../../../src/components/common/EmptyState/EmptyState';

describe('EmptyState', () => {
  it('exibe título, descrição e ação opcional', () => {
    render(<EmptyState illustration="empty.svg" title="Sem dados" description="Adicione um item." action={<button>Adicionar</button>} />);
    expect(screen.getByRole('heading', { name: 'Sem dados' })).toBeInTheDocument();
    expect(screen.getByText('Adicione um item.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Adicionar' })).toBeInTheDocument();
  });
});
