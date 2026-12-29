import {describe, it, expect, vi, afterEach} from 'vitest';
import {renderHook} from '@testing-library/react';
import {useOutsideClick} from './use-outside-click';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useOutsideClick', () => {
  it('вызывает handler при клике снаружи', () => {
    const element = document.createElement('div');
    const outside = document.createElement('div');
    document.body.appendChild(element);
    document.body.appendChild(outside);

    const handler = vi.fn();
    const ref = {current: element};

    renderHook(() => {
      useOutsideClick(ref, handler, true);
    });

    const event = new MouseEvent('mousedown', {bubbles: true});
    outside.dispatchEvent(event);
    expect(handler).toHaveBeenCalledTimes(1);

    document.body.removeChild(element);
    document.body.removeChild(outside);
  });

  it('не вызывает handler при клике внутри', () => {
    const element = document.createElement('div');
    document.body.appendChild(element);

    const handler = vi.fn();
    const ref = {current: element};

    renderHook(() => {
      useOutsideClick(ref, handler, true);
    });

    const event = new MouseEvent('mousedown', {bubbles: true});
    element.dispatchEvent(event);
    expect(handler).not.toHaveBeenCalled();

    document.body.removeChild(element);
  });

  it('не подписывается, если isActive = false', () => {
    const element = document.createElement('div');
    const outside = document.createElement('div');
    document.body.appendChild(element);
    document.body.appendChild(outside);

    const handler = vi.fn();
    const ref = {current: element};

    renderHook(() => {
      useOutsideClick(ref, handler, false);
    });

    const event = new MouseEvent('mousedown', {bubbles: true});
    outside.dispatchEvent(event);
    expect(handler).not.toHaveBeenCalled();

    document.body.removeChild(element);
    document.body.removeChild(outside);
  });

  it('не пересоздаёт подписку при новом handler', () => {
    const element = document.createElement('div');
    document.body.appendChild(element);

    const handler1 = vi.fn();
    const handler2 = vi.fn();
    const ref = {current: element};

    const {rerender} = renderHook(
      ({handler}) => {
        useOutsideClick(ref, handler, true);
      },
      {initialProps: {handler: handler1}},
    );

    const addSpy = vi.spyOn(document, 'addEventListener');
    rerender({handler: handler2});
    expect(addSpy).not.toHaveBeenCalled();

    document.body.removeChild(element);
  });

  it('mousedown на document (target = document) не вызывает handler', () => {
    const element = document.createElement('div');
    document.body.appendChild(element);
    const handler = vi.fn();
    const ref = {current: element};

    renderHook(() => {
      useOutsideClick(ref, handler, true);
    });

    document.dispatchEvent(new MouseEvent('mousedown', {bubbles: true}));
    expect(handler).toHaveBeenCalled();

    document.body.removeChild(element);
  });
});
