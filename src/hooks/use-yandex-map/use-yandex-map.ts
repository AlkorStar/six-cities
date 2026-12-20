import {useEffect, useRef, useState} from 'react';
import type {OfferPreview} from '../../types';

export interface YMap {
  destroy: () => void;
  setLocation: (location: {center: [number, number]; zoom: number}) => void;
  addChild: (child: unknown) => void;
  removeChild: (child: unknown) => void;
}

export interface YMapMarker {
  update: (props: {coordinates: [number, number]; properties?: Record<string, unknown>}) => void;
}

export interface YMapsApi {
  ready: Promise<void>;
  YMap: new (container: HTMLElement, props: Record<string, unknown>) => YMap;
  YMapMarker: new (props: Record<string, unknown>, content: HTMLElement) => YMapMarker;
  YMapDefaultSchemeLayer: new (props: Record<string, unknown>) => unknown;
  YMapDefaultFeaturesLayer: new (props: Record<string, unknown>) => unknown;
}

declare global {
  interface Window {
    ymaps3?: YMapsApi;
  }
}

let scriptPromise: Promise<YMapsApi> | null = null;

export function loadYandexMapsScript(apiKey: string): Promise<YMapsApi> {
  if (window.ymaps3) {
    return Promise.resolve(window.ymaps3);
  }
  if (scriptPromise) {
    return scriptPromise;
  }
  scriptPromise = new Promise<YMapsApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://api-maps.yandex.ru/v3/?apikey=${apiKey}&lang=ru_RU`;
    script.async = true;
    script.onload = () => {
      const ymaps = window.ymaps3;
      if (ymaps) {
        ymaps.ready
          .then(() => {
            resolve(ymaps);
          })
          .catch(() => {
            scriptPromise = null;
            reject(new Error('Yandex Maps API not ready'));
          });
      } else {
        scriptPromise = null;
        reject(new Error('Yandex Maps API not loaded'));
      }
    };
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('Failed to load Yandex Maps API'));
    };
    document.head.appendChild(script);
  });
  return scriptPromise;
}

interface UseYandexMapResult {
  error: string | null;
}

export function useYandexMap(
  containerRef: React.RefObject<HTMLElement | null>,
  cityName: string,
  offers: OfferPreview[],
  activeOfferId: string | null,
): UseYandexMapResult {
  const apiKey: string = import.meta.env.VITE_YANDEX_MAPS_KEY;
  const [error, setError] = useState<string | null>(
    apiKey ? null : 'Yandex Maps API key is not configured',
  );
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<YMap | null>(null);
  const markersRef = useRef<Map<string, YMapMarker>>(new Map());
  const ymapsRef = useRef<YMapsApi | null>(null);

  useEffect(() => {
    if (!apiKey) {
      return () => undefined;
    }
    const container = containerRef.current;
    if (!container) {
      return () => undefined;
    }

    let cancelled = false;

    loadYandexMapsScript(apiKey)
      .then((ymaps) => {
        if (cancelled || !containerRef.current) {
          return;
        }
        ymapsRef.current = ymaps;
        const map = new ymaps.YMap(containerRef.current, {
          location: {center: [2.351499, 48.85661], zoom: 13},
        });
        map.addChild(new ymaps.YMapDefaultSchemeLayer({}));
        map.addChild(new ymaps.YMapDefaultFeaturesLayer({}));
        mapRef.current = map;
        setMapReady(true);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) {
          setError('Failed to load Yandex Maps API');
        }
      });

    const markers = markersRef.current;

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.destroy();
        mapRef.current = null;
      }
      markers.clear();
      ymapsRef.current = null;
      setMapReady(false);
    };
  }, [containerRef, apiKey]);

  useEffect(() => {
    if (!mapReady || !mapRef.current || !offers.length) {
      return;
    }
    const firstOffer = offers[0];
    mapRef.current.setLocation({
      center: [firstOffer.location.longitude, firstOffer.location.latitude],
      zoom: firstOffer.location.zoom,
    });
  }, [cityName, offers, mapReady]);

  useEffect(() => {
    const ymaps = ymapsRef.current;
    const map = mapRef.current;
    if (!mapReady || !ymaps || !map) {
      return;
    }

    const currentIds = new Set(offers.map((offer) => offer.id));

    markersRef.current.forEach((marker, id) => {
      if (!currentIds.has(id)) {
        map.removeChild(marker);
        markersRef.current.delete(id);
      }
    });

    offers.forEach((offer) => {
      const isActive = offer.id === activeOfferId;
      const existing = markersRef.current.get(offer.id);
      if (existing) {
        existing.update({
          coordinates: [offer.location.longitude, offer.location.latitude],
          properties: {isActive},
        });
      } else {
        const content = document.createElement('div');
        content.className = `map__pin ${isActive ? 'map__pin--active' : ''}`;
        content.innerHTML = '<svg aria-hidden="true"><use href="#icon-pin"></use></svg>';
        const marker = new ymaps.YMapMarker(
          {
            coordinates: [offer.location.longitude, offer.location.latitude],
            properties: {isActive},
          },
          content,
        );
        map.addChild(marker);
        markersRef.current.set(offer.id, marker);
      }
    });
  }, [offers, activeOfferId, mapReady]);

  return {error};
}
