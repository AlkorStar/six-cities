import {useCallback, useEffect, useRef, useState} from 'react';
import {useAppDispatch} from '../../store/hooks';
import {fetchOffer, fetchNearby, fetchReviews} from '../../store/api-actions';
import {RETRIES} from '../../constants';
import type {Offer, OfferPreview, Review} from '../../types';

type Status = 'idle' | 'loading' | 'success' | 'error' | 'not-found';

interface UseOfferLoaderResult {
  status: Status;
  offer: Offer | null;
  nearby: OfferPreview[];
  reviews: Review[];
  error: string | null;
  retry: () => void;
}

const RETRY_DELAY = 1000;

function isNotFoundError(error: unknown): boolean {
  return error === 404;
}

function isRetryableError(error: unknown): boolean {
  if (error === 404) {
    return false;
  }
  if (typeof error === 'number' && error >= 500) {
    return true;
  }
  if (error === 'network') {
    return true;
  }
  return false;
}

export function useOfferLoader(offerId: string | undefined): UseOfferLoaderResult {
  const dispatch = useAppDispatch();
  const [status, setStatus] = useState<Status>('idle');
  const [offer, setOffer] = useState<Offer | null>(null);
  const [nearby, setNearby] = useState<OfferPreview[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<(() => void) | null>(null);
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadRef = useRef<() => Promise<void>>(() => Promise.resolve());

  const load = useCallback(async () => {
    if (!offerId) {
      return;
    }

    abortRef.current?.();
    abortRef.current = null;

    setStatus('loading');
    setError(null);

    const abortController = new AbortController();
    abortRef.current = () => {
      abortController.abort();
    };

    try {
      const [offerData, nearbyData, reviewsData] = await Promise.all([
        dispatch(fetchOffer({offerId, signal: abortController.signal})).unwrap(),
        dispatch(fetchNearby({offerId, signal: abortController.signal})).unwrap(),
        dispatch(fetchReviews({offerId, signal: abortController.signal})).unwrap(),
      ]);

      if (abortController.signal.aborted) {
        return;
      }

      setOffer(offerData);
      setNearby(nearbyData);
      setReviews(reviewsData);
      setStatus('success');
      retryCountRef.current = 0;
    } catch (err: unknown) {
      if (abortController.signal.aborted) {
        return;
      }

      if (isNotFoundError(err)) {
        setStatus('not-found');
        return;
      }

      if (isRetryableError(err) && retryCountRef.current < RETRIES) {
        retryCountRef.current += 1;
        retryTimerRef.current = setTimeout(() => {
          void loadRef.current();
        }, RETRY_DELAY);
        return;
      }

      setStatus('error');
      setError('Could not load offer. Try again');
    }
  }, [dispatch, offerId]);

  useEffect(() => {
    loadRef.current = load;
  }, [load]);

  useEffect(() => {
    retryCountRef.current = 0;
    queueMicrotask(() => {
      void load();
    });

    return () => {
      abortRef.current?.();
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
      }
    };
  }, [load]);

  const retry = useCallback(() => {
    retryCountRef.current = 0;
    void load();
  }, [load]);

  return {status, offer, nearby, reviews, error, retry};
}
