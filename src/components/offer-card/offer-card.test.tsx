import {describe, it, expect, afterEach} from 'vitest';
import {render, screen, cleanup} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import {OfferCard} from './offer-card';
import {mockOffers} from '../../mocks/offers';


// Очищаем DOM после каждого теста, чтобы не было "Found multiple elements"
afterEach(() => {
  cleanup();
});


describe('OfferCard', () => {
  it('отрисовывает название, цену и тип', () => {
    render(
      <MemoryRouter>
        <OfferCard offer={mockOffers[0]} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Beautiful & luxurious/i)).toBeInTheDocument();
    expect(screen.getByText('€120')).toBeInTheDocument();
    expect(screen.getByText('apartment')).toBeInTheDocument();
  });

  it('показывает метку Premium, если isPremium = true', () => {
    render(
      <MemoryRouter>
        <OfferCard offer={mockOffers[0]} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Premium')).toBeInTheDocument();
  });

  it('не показывает метку Premium, если isPremium = false', () => {
    render(
      <MemoryRouter>
        <OfferCard offer={mockOffers[1]} />
      </MemoryRouter>,
    );
    expect(screen.queryByText('Premium')).not.toBeInTheDocument();
  });
});
