import {startTransition, useOptimistic, useState} from 'react';
import {useNavigate} from 'react-router';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {selectIsAuth} from '../../store/selectors';
import {changeFavoriteStatus} from '../../store/api-actions';
import {updateFavorite} from '../../store/slices/offers-slice';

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

  const [optimisticIsFavorite, addOptimistic] = useOptimistic(
    initialIsFavorite,
    (_current, next: boolean) => next,
  );
  const [error, setError] = useState<string | null>(null);

  const [isPending, setIsPending] = useState(false);

  const toggle = () => {
    if (!isAuth) {
      void navigate('/login');
      return;
    }

    const nextStatus = !optimisticIsFavorite;
    setError(null);
    setIsPending(true);

    startTransition(async () => {
      addOptimistic(nextStatus);
      try {
        await dispatch(changeFavoriteStatus({offerId, status: nextStatus ? 1 : 0})).unwrap();
      } catch (err: unknown) {
        if (isConflictOrNotFound(err)) {
          dispatch(updateFavorite({offerId, isFavorite: nextStatus}));
        } else {
          setError('Could not update favorites. Try again');
        }
      } finally {
        setIsPending(false);
      }
    });
  };

  return {
    isFavorite: optimisticIsFavorite,
    isPending,
    error,
    toggle,
  };
}
