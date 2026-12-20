import {describe, it, expect, vi, afterEach} from 'vitest';
import {render, screen, cleanup} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {ReviewForm} from './review-form';

afterEach(() => {
  cleanup();
});

describe('ReviewForm', () => {
  it('кнопка Submit неактивна, пока данные невалидны', () => {
    render(<ReviewForm offerId="1" onSubmit={vi.fn()} />);
    const submitButton = screen.getByRole('button', {name: /submit/i});
    expect(submitButton).toBeDisabled();
  });

  it('включает кнопку при валидных данных и отправляет', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<ReviewForm offerId="1" onSubmit={onSubmit} />);

    const rating5 = screen.getByRole('radio', {name: '5'});
    await user.click(rating5);

    const textarea = screen.getByRole('textbox');
    const longComment = 'a'.repeat(50);
    await user.type(textarea, longComment);

    const submitButton = screen.getByRole('button', {name: /submit/i});
    expect(submitButton).not.toBeDisabled();

    await user.click(submitButton);
    expect(onSubmit).toHaveBeenCalledWith({rating: 5, comment: longComment});
  });

  it('показывает ошибку и не очищает поля при ошибке', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockRejectedValue(new Error('fail'));
    render(<ReviewForm offerId="1" onSubmit={onSubmit} />);

    await user.click(screen.getByRole('radio', {name: '5'}));
    await user.type(screen.getByRole('textbox'), 'a'.repeat(50));
    await user.click(screen.getByRole('button', {name: /submit/i}));

    expect(await screen.findByText(/could not submit/i)).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveValue('a'.repeat(50));
  });

  it('очищает поля после успешной отправки', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<ReviewForm offerId="1" onSubmit={onSubmit} />);

    await user.click(screen.getByRole('radio', {name: '4'}));
    await user.type(screen.getByRole('textbox'), 'a'.repeat(60));
    await user.click(screen.getByRole('button', {name: /submit/i}));

    await vi.waitFor(() => {
      expect(screen.getByRole('textbox')).toHaveValue('');
    });
  });
});
