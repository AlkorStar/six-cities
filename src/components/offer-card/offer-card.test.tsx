import {describe, it, expect, afterEach} from 'vitest';
import {render, screen, cleanup} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {OfferCard} from './offer-card';
import {mockOffers} from '../../mocks/offers';
import {cityReducer} from '../../store/slices/city-slice';
import {offersReducer} from '../../store/slices/offers-slice';
import {userReducer} from '../../store/slices/user-slice';
import {favoritesReducer} from '../../store/slices/favorites-slice';

// Очищаем DOM после каждого теста, чтобы не было "Found multiple elements"
afterEach(() => {
  cleanup();
});

const makeStore = () =>
  configureStore({
    reducer: {
      city: cityReducer,
      offers: offersReducer,
      user: userReducer,
      favorites: favoritesReducer,
    },
  });

const renderCard = (offer: typeof mockOffers[0]) =>
  render(
    <Provider store={makeStore()}>
      <MemoryRouter>
        <OfferCard offer={offer} />
      </MemoryRouter>
    </Provider>,
  );

describe('OfferCard', () => {
  it('отрисовывает название, цену и тип', () => {
    renderCard(mockOffers[0]);
    expect(screen.getByText(/Beautiful & luxurious/i)).toBeInTheDocument();
    expect(screen.getByText('€120')).toBeInTheDocument();
    expect(screen.getByText('apartment')).toBeInTheDocument();
  });

  it('показывает метку Premium, если isPremium = true', () => {
    renderCard(mockOffers[0]);
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('не показывает метку Premium, если isPremium = false', () => {
    renderCard(mockOffers[1]);
    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });
});
