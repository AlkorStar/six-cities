import {describe, it, expect} from 'vitest';
import {cityReducer, changeCity} from './city-slice';
import {DEFAULT_CITY} from '../../constants';

describe('citySlice', () => {
  it('начальное состояние — DEFAULT_CITY', () => {
    expect(cityReducer(undefined, {type: '@@INIT'})).toBe(DEFAULT_CITY);
  });

  it('changeCity меняет город', () => {
    expect(cityReducer(DEFAULT_CITY, changeCity('Amsterdam'))).toBe('Amsterdam');
  });
});
