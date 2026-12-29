import {describe, it, expect, beforeEach, afterEach} from 'vitest';
import {renderHook, waitFor, act} from '@testing-library/react';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import type {ReactNode} from 'react';
import MockAdapter from 'axios-mock-adapter';
import {api} from '../../services/api';
import {useOfferLoader} from './use-offer-loader';
import {cityReducer} from '../../store/slices/city-slice';
import {offersReducer} from '../../store/slices/offers-slice';
import {userReducer} from '../../store/slices/user-slice';

const mock = new MockAdapter(api);

const makeStore = () =>
  configureStore({
    reducer: {city: cityReducer, offers: offersReducer, user: userReducer},
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({thunk: {extraArgument: api}}),
  });

const wrapper = ({children}: {children: ReactNode}) => {
  const store = makeStore();
  return <Provider store={store}>{children}</Provider>;
};

const mockOffer = {
  id: '1',
  title: 'Offer 1',
  type: 'apartment',
  price: 100,
  city: {name: 'Paris', location: {latitude: 48.85661, longitude: 2.351499, zoom: 13}},
  location: {latitude: 48.85661, longitude: 2.351499, zoom: 16},
  isFavorite: false,
  isPremium: false,
  rating: 4.8,
  description: 'desc',
  bedrooms: 3,
  goods: ['Wifi'],
  host: {name: 'Host', avatarUrl: '/img/avatars/avatar-angelina.svg', isPro: true},
  images: ['/img/offers/1.jpg'],
  maxAdults: 4,
};

const mockNearby = [{...mockOffer, id: '2', previewImage: '/img/offers/2.jpg'}];
const mockReviews = [{id: 'r1', date: '2019-04-24', user: {name: 'Max', avatarUrl: '/img/avatars/user-1.svg', isPro: false}, comment: 'text', rating: 4}];

beforeEach(() => {
  mock.reset();
});

afterEach(() => {
  mock.reset();
});

describe('useOfferLoader', () => {
  it('загружает предложение, соседние и отзывы', async () => {
    mock.onGet('/offers/1').reply(200, mockOffer);
    mock.onGet('/offers/1/nearby').reply(200, mockNearby);
    mock.onGet('/comments/1').reply(200, mockReviews);

    const {result} = renderHook(() => useOfferLoader('1'), {wrapper});

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });

    expect(result.current.offer?.id).toBe('1');
    expect(result.current.nearby).toHaveLength(1);
    expect(result.current.reviews).toHaveLength(1);
  });

  it('404 → status not-found без повтора', async () => {
    mock.onGet('/offers/1').reply(404);
    mock.onGet('/offers/1/nearby').reply(404);
    mock.onGet('/comments/1').reply(404);

    const {result} = renderHook(() => useOfferLoader('1'), {wrapper});

    await waitFor(() => {
      expect(result.current.status).toBe('not-found');
    });
  });

  it('5xx → автоповтор (retries раз), затем error', async () => {
    mock.onGet('/offers/1').reply(500);
    mock.onGet('/offers/1/nearby').reply(500);
    mock.onGet('/comments/1').reply(500);

    const {result} = renderHook(() => useOfferLoader('1'), {wrapper});

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    }, {timeout: 5000});
  });

  it('retry повторяет запрос после ошибки', async () => {
    mock.onGet('/offers/1').replyOnce(400);
    mock.onGet('/offers/1/nearby').replyOnce(400);
    mock.onGet('/comments/1').replyOnce(400);
    mock.onGet('/offers/1').reply(200, mockOffer);
    mock.onGet('/offers/1/nearby').reply(200, mockNearby);
    mock.onGet('/comments/1').reply(200, mockReviews);

    const {result} = renderHook(() => useOfferLoader('1'), {wrapper});

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    });

    act(() => {
      result.current.retry();
    });

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });
  });

  it('отмена при смене offerId не показывает ошибку', async () => {
    mock.onGet('/offers/1').reply(200, mockOffer);
    mock.onGet('/offers/1/nearby').reply(200, mockNearby);
    mock.onGet('/comments/1').reply(200, mockReviews);
    mock.onGet('/offers/2').reply(200, {...mockOffer, id: '2'});
    mock.onGet('/offers/2/nearby').reply(200, mockNearby);
    mock.onGet('/comments/2').reply(200, mockReviews);

    const {result, rerender} = renderHook(
      ({id}) => useOfferLoader(id),
      {wrapper, initialProps: {id: '1'}},
    );

    rerender({id: '2'});

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });
  });

  it('ECONNABORTED — автоповтор', async () => {
    mock.onGet('/offers/1').reply(() => Promise.reject(Object.assign(new Error('timeout'), {code: 'ECONNABORTED'})));
    mock.onGet('/offers/1/nearby').reply(() => Promise.reject(Object.assign(new Error('timeout'), {code: 'ECONNABORTED'})));
    mock.onGet('/comments/1').reply(() => Promise.reject(Object.assign(new Error('timeout'), {code: 'ECONNABORTED'})));

    const {result} = renderHook(() => useOfferLoader('1'), {wrapper});

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    }, {timeout: 5000});
  });
});
