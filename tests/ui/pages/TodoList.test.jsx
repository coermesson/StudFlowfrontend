import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

vi.mock('../../../src/services/todoService', () => ({
  getListas: vi.fn(), buscarLista: vi.fn(), cadastrarLista: vi.fn(), atualizarLista: vi.fn(),
  excluirLista: vi.fn(), getItens: vi.fn(), cadastrarItem: vi.fn(), atualizarItem: vi.fn(), excluirItem: vi.fn(),
}));
vi.mock('../../../src/services/materiaService', () => ({ getMaterias: vi.fn() }));
import { buscarLista, getItens } from '../../../src/services/todoService';
import { getMaterias } from '../../../src/services/materiaService';
import TodoList from '../../../src/pages/TodoList/TodoList';

beforeEach(() => vi.clearAllMocks());

describe('TodoList', () => {
  it('exibe os itens e reflete o estado concluído no checkbox', async () => {
    buscarLista.mockResolvedValue({ id: 'l1', nome: 'Revisão', materiaId: 'm1' });
    getItens.mockResolvedValue([{ id: 'i1', listaId: 'l1', descricao: 'Revisar anotações', feito: true }]);
    getMaterias.mockResolvedValue([{ id: 'm1', nome: 'Cálculo', cursoId: 'c1' }]);
    render(
      <MemoryRouter initialEntries={['/todo/l1']}>
        <Routes><Route path="/todo/:id" element={<TodoList />} /></Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByText('Revisar anotações')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeChecked();
  });
});
