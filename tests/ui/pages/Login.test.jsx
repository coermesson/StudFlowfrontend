import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const { mockUseAuth } = vi.hoisted(() => ({ mockUseAuth: vi.fn() }));
vi.mock('../../../src/contexts/AuthContext', () => ({ useAuth: mockUseAuth }));
import Login from '../../../src/pages/Login/Login';

beforeEach(() => mockUseAuth.mockReset());

describe('Login', () => {
  it('apresenta e-mail e senha e mostra erro retornado pelo serviço de autenticação', async () => {
    const user = userEvent.setup();
    const entrar = vi.fn().mockRejectedValue(new Error('Credenciais inválidas'));
    mockUseAuth.mockReturnValue({ entrar });
    render(<MemoryRouter><Login /></MemoryRouter>);
    await user.type(screen.getByLabelText('E-mail'), 'ana@example.com');
    await user.type(screen.getByLabelText('Senha'), 'senha-incorreta');
    await user.click(screen.getByRole('button', { name: 'Entrar' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Credenciais inválidas');
    expect(entrar).toHaveBeenCalledWith('ana@example.com', 'senha-incorreta');
  });
});
