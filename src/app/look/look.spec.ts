import { TestBed } from '@angular/core/testing';
import { CONTENT } from '../content/content';
import { Look } from './look';

describe('Look', () => {
  beforeEach(() => localStorage.clear());

  it('opens with the look from content.ts', () => {
    expect(TestBed.inject(Look).choices()).toEqual(CONTENT.look);
  });

  it('changes, applies and remembers a choice', () => {
    const look = TestBed.inject(Look);
    look.choose('colour', 'blueprint');
    TestBed.tick();
    expect(document.documentElement.dataset['colour']).toBe('blueprint');
    expect(JSON.parse(localStorage.getItem('look')!).colour).toBe('blueprint');
  });

  it('ignores values that do not exist', () => {
    const look = TestBed.inject(Look);
    look.choose('colour', 'nonsense');
    expect(look.choices().colour).toBe(CONTENT.look.colour);
  });
});
