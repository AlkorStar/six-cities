import {describe, it, expect, vi, beforeEach, afterEach} from 'vitest';
import {renderHook} from '@testing-library/react';
import {useYandexMap, loadYandexMapsScript} from './use-yandex-map';
import {mockOffers} from '../../mocks/offers';

const mockMapDestroy = vi.fn();
const mockMapSetLocation = vi.fn();
const mockMapAddChild = vi.fn();
const mockMapRemoveChild = vi.fn();
const mockMarkerUpdate = vi.fn();

const mockYMap = vi.fn(function () {
  return {
    destroy: mockMapDestroy,
    setLocation: mockMapSetLocation,
    addChild: mockMapAddChild,
    removeChild: mockMapRemoveChild,
  };
});

const mockYMapMarker = vi.fn(function () {
  return {
    update: mockMarkerUpdate,
  };
});

const mockYMapDefaultSchemeLayer = vi.fn(function () {
  return {};
});
const mockYMapDefaultFeaturesLayer = vi.fn(function () {
  return {};
});
const mockYmaps = {
  ready: Promise.resolve(),
  YMap: mockYMap,
  YMapMarker: mockYMapMarker,
  YMapDefaultSchemeLayer: mockYMapDefaultSchemeLayer,
  YMapDefaultFeaturesLayer: mockYMapDefaultFeaturesLayer,
};

beforeEach(() => {
  vi.stubGlobal('ymaps3', mockYmaps);
  vi.stubEnv('VITE_YANDEX_MAPS_KEY', 'test-key');
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe('loadYandexMapsScript', () => {
  it('загружает скрипт один раз при двух одновременных вызовах', async () => {
    Reflect.deleteProperty(window, 'ymaps3');
    const appendChildSpy = vi.spyOn(document.head, 'appendChild').mockImplementation((node) => {
      const script = node as HTMLScriptElement;
      window.ymaps3 = mockYmaps;
      script.onload?.(new Event('load'));
      return node;
    });

    const [y1, y2] = await Promise.all([
      loadYandexMapsScript('test-key'),
      loadYandexMapsScript('test-key'),
    ]);
    expect(y1).toBe(mockYmaps);
    expect(y2).toBe(mockYmaps);
    expect(appendChildSpy).toHaveBeenCalledTimes(1);
    appendChildSpy.mockRestore();
  });
});

describe('useYandexMap', () => {
  it('создаёт карту один раз', async () => {
    const container = document.createElement('div');
    const ref = {current: container};

    renderHook(() => useYandexMap(ref, 'Paris', mockOffers, null));

    await vi.waitFor(() => {
      expect(mockYMap).toHaveBeenCalledTimes(1);
    });
  });

  it('вызывает destroy при размонтировании', async () => {
    const container = document.createElement('div');
    const ref = {current: container};

    const {unmount} = renderHook(() => useYandexMap(ref, 'Paris', mockOffers, null));

    await vi.waitFor(() => {
      expect(mockYMap).toHaveBeenCalled();
    });

    unmount();

    await vi.waitFor(() => {
      expect(mockMapDestroy).toHaveBeenCalled();
    });
  });

  it('меняет центр при смене города, не создаёт карту заново', async () => {
    const container = document.createElement('div');
    const ref = {current: container};

    const {rerender} = renderHook(
      ({city}) => useYandexMap(ref, city, mockOffers, null),
      {initialProps: {city: 'Paris'}},
    );

    await vi.waitFor(() => {
      expect(mockYMap).toHaveBeenCalledTimes(1);
    });

    rerender({city: 'Amsterdam'});

    await vi.waitFor(() => {
      expect(mockMapSetLocation).toHaveBeenCalled();
    });
    expect(mockYMap).toHaveBeenCalledTimes(1);
  });

  it('обновляет маркеры при смене activeOfferId', async () => {
    const container = document.createElement('div');
    const ref = {current: container};

    const {rerender} = renderHook(
      ({activeId}) => useYandexMap(ref, 'Paris', mockOffers, activeId),
      {initialProps: {activeId: null as string | null}},
    );

    await vi.waitFor(() => {
      expect(mockYMapMarker).toHaveBeenCalled();
    });

    rerender({activeId: '1'});

    await vi.waitFor(() => {
      expect(mockMarkerUpdate).toHaveBeenCalled();
    });
  });

  it('показывает ошибку, если ключ не задан', async () => {
    vi.stubEnv('VITE_YANDEX_MAPS_KEY', '');
    const container = document.createElement('div');
    const ref = {current: container};

    const {result} = renderHook(() => useYandexMap(ref, 'Paris', mockOffers, null));

    await vi.waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });
  });
});
