import {describe, it, expect, vi, afterEach} from 'vitest';
import {renderHook} from '@testing-library/react';
import {useKeydown} from './use-keydown';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useKeydown', () => {
  it('вызывает handler при нажатии нужной клавиши', () => {
    const handler = vi.fn();
    renderHook(() => {
      useKeydown('Escape', handler, true);
    });

    document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape'}));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('не вызывает handler при другой клавише', () => {
    const handler = vi.fn();
    renderHook(() => {
      useKeydown('Escape', handler, true);
    });

    document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter'}));
    expect(handler).not.toHaveBeenCalled();
  });

  it('не подписывается, если isActive = false', () => {
    const handler = vi.fn();
    renderHook(() => {
      useKeydown('Escape', handler, false);
    });

    document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape'}));
    expect(handler).not.toHaveBeenCalled();
  });

  it('не пересоздаёт подписку при новом handler', () => {
    const handler1 = vi.fn();
    const handler2 = vi.fn();
    const {rerender} = renderHook(
      ({handler}) => {
        useKeydown('Escape', handler, true);
      },
      {initialProps: {handler: handler1}},
    );

    const addSpy = vi.spyOn(document, 'addEventListener');
    rerender({handler: handler2});
    expect(addSpy).not.toHaveBeenCalled();
  });
});
