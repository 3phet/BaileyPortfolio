import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { CONTENT } from './content/content';

describe('Site', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('links to the three sections', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = [...fixture.nativeElement.querySelectorAll('nav a')] as HTMLAnchorElement[];
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['/films', '/photography', '/about']);
  });

  it('lists every film', async () => {
    const harness = await RouterTestingHarness.create('/films');
    expect(harness.routeNativeElement?.querySelectorAll('li')).toHaveLength(CONTENT.films.length);
  });

  it('opens a film from its address and points to the next one', async () => {
    const [first, second] = CONTENT.films;
    const harness = await RouterTestingHarness.create(`/films/${first.slug}`);
    const page = harness.routeNativeElement;
    expect(page?.querySelector('h1')?.textContent).toContain(first.title);
    expect(page?.querySelector('.next')?.getAttribute('href')).toBe(`/films/${second.slug}`);
  });

  it('says so when a film does not exist', async () => {
    const harness = await RouterTestingHarness.create('/films/nope');
    expect(harness.routeNativeElement?.textContent).toContain('Film not found');
  });
});
