import { ClockPipe } from './clock-pipe';

describe('ClockPipe', () => {
  it('formats short and long films', () => {
    const clock = new ClockPipe();
    expect(clock.transform(245.7)).toBe('4:05');
    expect(clock.transform(3729)).toBe('1:02:09');
    expect(clock.transform(NaN)).toBe('0:00');
  });
});
