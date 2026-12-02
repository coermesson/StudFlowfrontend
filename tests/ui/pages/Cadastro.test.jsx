import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../../../src/services/authService', () => ({ cadastrar: vi.fn() }));
import { cadastrar } from '../../../src/services/authService';
import Register from '../../../src/pages/Register/Register';

beforeEach(() => vi.clearAllMocks());

describe('Cadastro', () => {
  it('envia nome, e-mail e senha e informa erro da API', async () => {
    const user = userEvent.setup();
    cadastrar.mockRejectedValue(new Error('E-mail já cadastrado'));
    render(<MemoryRouter><Register /></MemoryRouter>);
    await user.type(screen.getByLabelText('Nome'), 'Ana');
    await user.type(screen.getByLabelText('E-mail'), 'ana@example.com');
    await user.type(screen.getByLabelText('Senha'), 'senha-segura');
    await user.click(screen.getByRole('button', { name: 'Cadastrar' }));
    expect(await screen.findByText('E-mail já cadastrado')).toBeInTheDocument();
    expect(cadastrar).toHaveBeenCalledWith('Ana', 'ana@example.com', 'senha-segura');
  });
});
