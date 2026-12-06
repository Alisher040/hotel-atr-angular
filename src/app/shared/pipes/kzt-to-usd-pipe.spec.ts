import { KztToUsdPipe } from './kzt-to-usd-pipe';

describe('KztToUsdPipe', () => {
  it('create an instance', () => {
    const pipe = new KztToUsdPipe();
    expect(pipe).toBeTruthy();
  });
});
