import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../../src/services/cursoService', () => ({
  getCursos: vi.fn(), cadastrarCurso: vi.fn(), atualizarCurso: vi.fn(), excluirCurso: vi.fn(),
}));
import { getCursos } from '../../../src/services/cursoService';
import Courses from '../../../src/pages/Courses/Courses';

beforeEach(() => vi.clearAllMocks());

describe('Courses', () => {
  it('exibe estado vazio e abre o formulário de curso', async () => {
    getCursos.mockResolvedValue([]);
    const user = userEvent.setup();
    render(<MemoryRouter><Courses /></MemoryRouter>);
    expect(await screen.findByRole('heading', { name: 'Nenhum curso cadastrado' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Adicionar curso/ }));
    expect(screen.getByRole('dialog', { name: 'Adicionar curso' })).toBeInTheDocument();
    expect(screen.getByLabelText('Nome do curso')).toBeInTheDocument();
  });
});
