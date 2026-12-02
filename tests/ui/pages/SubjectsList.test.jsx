import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

vi.mock('../../../src/services/cursoService', () => ({ getCursos: vi.fn() }));
vi.mock('../../../src/services/materiaService', () => ({
  getMaterias: vi.fn(), cadastrarMateria: vi.fn(), atualizarMateria: vi.fn(), excluirMateria: vi.fn(),
}));
import { getCursos } from '../../../src/services/cursoService';
import { getMaterias } from '../../../src/services/materiaService';
import SubjectsList from '../../../src/pages/SubjectsList/SubjectsList';

beforeEach(() => vi.clearAllMocks());

describe('SubjectsList', () => {
  it('filtra as matérias pelo curso e abre formulário de cadastro', async () => {
    getCursos.mockResolvedValue([{ id: 'c1', nome: 'Engenharia' }]);
    getMaterias.mockResolvedValue([
      { id: 'm1', nome: 'Cálculo', cursoId: 'c1' },
      { id: 'm2', nome: 'História', cursoId: 'c2' },
    ]);
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/cursos/c1']}>
        <Routes><Route path="/cursos/:id" element={<SubjectsList />} /></Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByText('Curso: Engenharia')).toBeInTheDocument();
    expect(screen.getByText('Cálculo')).toBeInTheDocument();
    expect(screen.queryByText('História')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Adicionar matéria/i }));
    expect(screen.getByLabelText('Nome da matéria')).toBeInTheDocument();
  });
});
