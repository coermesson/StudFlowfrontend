import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const { mockUsePomodoro } = vi.hoisted(() => ({ mockUsePomodoro: vi.fn() }));
vi.mock('../../../src/contexts/PomodoroContext', () => ({ usePomodoro: mockUsePomodoro }));
import Pomodoro from '../../../src/pages/Pomodoro/Pomodoro';

beforeEach(() => mockUsePomodoro.mockReset());

describe('Pomodoro', () => {
  it('apresenta modos, tempo e controles ligados ao contexto', async () => {
    const iniciar = vi.fn();
    mockUsePomodoro.mockReturnValue({
      modo: 'foco', tempoRestante: 1500, emAndamento: false, fimDoCiclo: false,
      iniciar, pausar: vi.fn(), reiniciar: vi.fn(), selecionarModo: vi.fn(),
    });
    const user = userEvent.setup();
    render(<Pomodoro />);
    expect(screen.getByRole('heading', { name: 'Pomodoro' })).toBeInTheDocument();
    expect(screen.getByText('25:00')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Iniciar/ }));
    expect(iniciar).toHaveBeenCalledOnce();
  });
});
