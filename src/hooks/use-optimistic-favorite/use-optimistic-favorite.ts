import {useCallback, useRef, useState} from 'react';
import {useNavigate} from 'react-router';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {selectIsAuth} from '../../store/selectors';
import {changeFavoriteStatus} from '../../store/api-actions';

interface UseOptimisticFavoriteResult {
  isFavorite: boolean;
  isPending: boolean;
  error: string | null;
  toggle: () => void;
}

function isConflictOrNotFound(error: unknown): boolean {
  return error === 409 || error === 404;
}

export function useOptimisticFavorite(
  offerId: string,
  initialIsFavorite: boolean,
): UseOptimisticFavoriteResult {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isAuth = useAppSelector(selectIsAuth);

  const [optimisticIsFavorite, setOptimisticIsFavorite] = useState(initialIsFavorite);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isProcessingRef = useRef(false);
  const targetStatusRef = useRef(initialIsFavorite);

  const toggle = useCallback(() => {
    if (!isAuth) {
      void navigate('/login');
      return;
    }

    const nextStatus = !optimisticIsFavorite;
    targetStatusRef.current = nextStatus;
    setOptimisticIsFavorite(nextStatus);
    setError(null);

    if (isProcessingRef.current) {
      return;
    }

    isProcessingRef.current = true;
    setIsPending(true);

    const run = async () => {
      try {
        const status = targetStatusRef.current ? 1 : 0;
        await dispatch(changeFavoriteStatus({offerId, status})).unwrap();
        // после успеха — если за время запроса пользователь ещё кликал, отправим итоговое
        if (targetStatusRef.current !== nextStatus) {
          const nextStatus2 = targetStatusRef.current;
          await dispatch(
            changeFavoriteStatus({offerId, status: nextStatus2 ? 1 : 0}),
          ).unwrap();
        }
        setOptimisticIsFavorite(targetStatusRef.current);
      } catch (err: unknown) {
        // 409 / 404 — не ошибка (совпадение состояния)
        if (isConflictOrNotFound(err)) {
          setOptimisticIsFavorite(targetStatusRef.current);
        } else {
          setOptimisticIsFavorite(!targetStatusRef.current);
          setError('Could not update favorites. Try again');
        }
      } finally {
        isProcessingRef.current = false;
        setIsPending(false);
      }
    };

    void run();
  }, [dispatch, navigate, isAuth, offerId, optimisticIsFavorite]);

  return {isFavorite: optimisticIsFavorite, isPending, error, toggle};
}
