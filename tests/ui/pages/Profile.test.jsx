import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const { mockUseAuth } = vi.hoisted(() => ({ mockUseAuth: vi.fn() }));
vi.mock('../../../src/contexts/AuthContext', () => ({ useAuth: mockUseAuth }));
import Profile from '../../../src/pages/Profile/Profile';

beforeEach(() => mockUseAuth.mockReset());

describe('Profile', () => {
  it('preenche os dados recebidos pelo contexto e salva sem enviar senha vazia', async () => {
    const user = userEvent.setup();
    const atualizarPerfil = vi.fn().mockResolvedValue({});
    const usuarioMock = { id: 'u1', nome: 'Ana', email: 'ana@example.com' };
    mockUseAuth.mockReturnValue({ usuario: usuarioMock, atualizarPerfil });

    render(<Profile />);

    expect(screen.getByLabelText('Nome')).toHaveValue('Ana');
    expect(screen.getByLabelText('E-mail')).toHaveValue('ana@example.com');
    await user.clear(screen.getByLabelText('Nome'));
    await user.type(screen.getByLabelText('Nome'), 'Ana Silva');
    await user.click(screen.getByRole('button', { name: 'Salvar alterações' }));
    expect(await screen.findByText('Perfil atualizado com sucesso!')).toBeInTheDocument();
    expect(atualizarPerfil).toHaveBeenCalledWith({ nome: 'Ana Silva', email: 'ana@example.com' });
  });
});
