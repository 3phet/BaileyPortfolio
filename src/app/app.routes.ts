import { ResolveFn, Routes } from '@angular/router';
import { CONTENT } from './content/content';

const filmTitle: ResolveFn<string> = (route) => {
  const film = CONTENT.films.find((f) => f.slug === route.paramMap.get('slug'));
  return `${film?.title ?? 'Film not found'}, ${CONTENT.name}`;
};

// loadComponent means each page's code is downloaded only when someone opens that page.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'films' },
  {
    path: 'films',
    title: `${CONTENT.name} films`,
    loadComponent: () => import('./films/film-list').then((m) => m.FilmList),
  },
  {
    path: 'films/:slug',
    title: filmTitle,
    loadComponent: () => import('./films/film-page').then((m) => m.FilmPage),
  },
  {
    path: 'photography',
    title: `Photography, ${CONTENT.name}`,
    loadComponent: () => import('./photography/photography').then((m) => m.Photography),
  },
  {
    path: 'about',
    title: `About, ${CONTENT.name}`,
    loadComponent: () => import('./about/about').then((m) => m.About),
  },
  { path: '**', redirectTo: 'films' },
];
