import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../../src/services/kanbanService', () => ({
  getQuadros: vi.fn(), buscarQuadro: vi.fn(), cadastrarQuadro: vi.fn(), atualizarQuadro: vi.fn(),
  excluirQuadro: vi.fn(), getTarefas: vi.fn(), cadastrarTarefa: vi.fn(), atualizarTarefa: vi.fn(), excluirTarefa: vi.fn(),
}));
vi.mock('../../../src/services/materiaService', () => ({ getMaterias: vi.fn() }));
import { getQuadros } from '../../../src/services/kanbanService';
import { getMaterias } from '../../../src/services/materiaService';
import Kanban from '../../../src/pages/Kanban/Kanban';

beforeEach(() => vi.clearAllMocks());

describe('Kanban', () => {
  it('exibe a página e abre formulário com matérias disponíveis', async () => {
    getQuadros.mockResolvedValue([]);
    getMaterias.mockResolvedValue([{ id: 'm1', nome: 'Cálculo', cursoId: 'c1' }]);
    const user = userEvent.setup();
    render(<MemoryRouter><Kanban /></MemoryRouter>);
    expect(await screen.findByRole('heading', { name: 'Kanban' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Novo quadro/i }));
    expect(screen.getByLabelText('Nome do quadro')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Cálculo' })).toBeInTheDocument();
  });
});
