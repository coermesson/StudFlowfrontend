import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../../src/services/todoService', () => ({
  getListas: vi.fn(), buscarLista: vi.fn(), cadastrarLista: vi.fn(), atualizarLista: vi.fn(),
  excluirLista: vi.fn(), getItens: vi.fn(), cadastrarItem: vi.fn(), atualizarItem: vi.fn(), excluirItem: vi.fn(),
}));
vi.mock('../../../src/services/materiaService', () => ({ getMaterias: vi.fn() }));
import { getListas } from '../../../src/services/todoService';
import { getMaterias } from '../../../src/services/materiaService';
import Todo from '../../../src/pages/Todo/Todo';

beforeEach(() => vi.clearAllMocks());

describe('Todo', () => {
  it('informa que é necessário cadastrar uma matéria quando não há listas', async () => {
    getListas.mockResolvedValue([]);
    getMaterias.mockResolvedValue([]);
    render(<MemoryRouter><Todo /></MemoryRouter>);
    expect(await screen.findByRole('heading', { name: 'Nenhuma lista disponível' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Nova lista' })).toBeDisabled();
  });
});
