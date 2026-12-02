import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

vi.mock('../../../src/services/kanbanService', () => ({
  getQuadros: vi.fn(), buscarQuadro: vi.fn(), cadastrarQuadro: vi.fn(), atualizarQuadro: vi.fn(),
  excluirQuadro: vi.fn(), getTarefas: vi.fn(), cadastrarTarefa: vi.fn(), atualizarTarefa: vi.fn(), excluirTarefa: vi.fn(),
}));
vi.mock('../../../src/services/materiaService', () => ({ getMaterias: vi.fn() }));
import { buscarQuadro, getTarefas } from '../../../src/services/kanbanService';
import { getMaterias } from '../../../src/services/materiaService';
import KanbanBoard from '../../../src/pages/KanbanBoard/KanbanBoard';

beforeEach(() => vi.clearAllMocks());

describe('KanbanBoard', () => {
  it('mostra tarefas e abre o formulário de cadastro', async () => {
    buscarQuadro.mockResolvedValue({ id: 'q1', nome: 'Estudos', materiaId: 'm1' });
    getTarefas.mockResolvedValue([{
      id: 't1', titulo: 'Ler capítulo', descricao: 'Capítulo 1',
      prioridade: 'alta', status: 'a fazer', quadroId: 'q1',
    }]);
    getMaterias.mockResolvedValue([{ id: 'm1', nome: 'Cálculo', cursoId: 'c1' }]);
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/kanban/q1']}>
        <Routes><Route path="/kanban/:id" element={<KanbanBoard />} /></Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByText('Ler capítulo')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Nova tarefa/i }));
    expect(screen.getByLabelText('Título')).toBeInTheDocument();
    expect(screen.getByLabelText('Descrição')).toBeInTheDocument();
  });
});
