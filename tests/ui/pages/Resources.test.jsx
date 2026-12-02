import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

vi.mock('../../../src/services/arquivoService', () => ({
  getArquivos: vi.fn(), cadastrarArquivo: vi.fn(), baixarArquivo: vi.fn(), excluirArquivo: vi.fn(),
}));
vi.mock('../../../src/services/materiaService', () => ({ buscarMateria: vi.fn() }));
import { getArquivos } from '../../../src/services/arquivoService';
import { buscarMateria } from '../../../src/services/materiaService';
import Resources from '../../../src/pages/Resources/Resources';

beforeEach(() => vi.clearAllMocks());

describe('Resources', () => {
  it('exibe o estado vazio quando não há arquivos da matéria', async () => {
    buscarMateria.mockResolvedValue({ id: 'm1', nome: 'Cálculo', cursoId: 'c1' });
    getArquivos.mockResolvedValue([]);
    render(
      <MemoryRouter initialEntries={['/materias/m1']}>
        <Routes><Route path="/materias/:id" element={<Resources />} /></Routes>
      </MemoryRouter>,
    );
    expect(await screen.findByText('Cálculo')).toBeInTheDocument();
    expect(await screen.findByText(/Nenhum recurso cadastrado/i)).toBeInTheDocument();
  });
});
