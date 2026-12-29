import type {LoaderFunctionArgs} from 'react-router';
import {store} from '../store';
import {fetchOffer, fetchNearby, fetchReviews} from '../store/api-actions';

export async function offerLoader({params, request}: LoaderFunctionArgs) {
  const offerId = params.id;
  if (!offerId) {
    // React Router обрабатывает Response как error boundary (errorElement)
    // eslint-disable-next-line @typescript-eslint/only-throw-error
    throw new Response('Not Found', {status: 404});
  }

  const {signal} = request;

  try {
    const [offer, nearby, reviews] = await Promise.all([
      store.dispatch(fetchOffer({offerId, signal})).unwrap(),
      store.dispatch(fetchNearby({offerId, signal})).unwrap(),
      store.dispatch(fetchReviews({offerId, signal})).unwrap(),
    ]);
    return {offer, nearby, reviews};
  } catch (error: unknown) {
    if (error === 404) {
      // eslint-disable-next-line @typescript-eslint/only-throw-error
      throw new Response('Not Found', {status: 404});
    }
    // eslint-disable-next-line @typescript-eslint/only-throw-error
    throw new Response('Server Error', {status: 500});
  }
}
