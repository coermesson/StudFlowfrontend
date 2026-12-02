import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

const { mockUseAuth } = vi.hoisted(() => ({ mockUseAuth: vi.fn() }));
vi.mock('../../../src/contexts/AuthContext', () => ({ useAuth: mockUseAuth }));

import Header from '../../../src/components/layout/Header/Header';

beforeEach(() => {
  mockUseAuth.mockReturnValue({ usuario: { nome: 'Ana', email: 'ana@example.com' } });
});

describe('Header', () => {
  it('exibe os links de navegação e chama sair pelo menu do perfil', async () => {
    const user = userEvent.setup();
    const onLogout = vi.fn();
    render(<MemoryRouter><Header onLogout={onLogout} /></MemoryRouter>);

    expect(screen.getByRole('link', { name: 'Kanban' })).toHaveAttribute('href', '/kanban');
    expect(screen.getByRole('link', { name: 'ToDo' })).toHaveAttribute('href', '/todo');
    expect(screen.getByRole('link', { name: 'Pomodoro' })).toHaveAttribute('href', '/pomodoro');
    expect(screen.getByRole('link', { name: 'Cursos' })).toHaveAttribute('href', '/cursos');
    await user.click(screen.getByRole('button', { name: 'Abrir menu do perfil' }));
    expect(screen.getByText('Ana')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Sair' }));
    expect(onLogout).toHaveBeenCalledOnce();
  });
});
