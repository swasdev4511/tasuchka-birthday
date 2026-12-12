import { Routes } from '@angular/router';
import { AppRoute, WishStep } from './core/enums';
import { stepGuard } from './core/guards/step.guard';

export const routes: Routes = [
  {
    path: AppRoute.Start,
    title: 'A surprise for you',
    pathMatch: 'full',
    loadComponent: () => import('./features/start/start-page').then((m) => m.StartPage),
  },
  {
    path: AppRoute.Balloons,
    title: 'Make a wish',
    canActivate: [stepGuard(WishStep.Balloons)],
    loadComponent: () => import('./features/balloons/balloons-page').then((m) => m.BalloonsPage),
  },
  {
    path: AppRoute.Cake,
    title: 'Make a wish',
    canActivate: [stepGuard(WishStep.Cake)],
    loadComponent: () => import('./features/cake/cake-page').then((m) => m.CakePage),
  },
  {
    path: AppRoute.Memories,
    title: 'Мой любимый вид',
    canActivate: [stepGuard(WishStep.Memories)],
    loadComponent: () => import('./features/memories/memories-page').then((m) => m.MemoriesPage),
  },
  {
    path: AppRoute.Letter,
    title: 'A letter for you',
    canActivate: [stepGuard(WishStep.Letter)],
    loadComponent: () => import('./features/letter/letter-page').then((m) => m.LetterPage),
  },
  {
    path: AppRoute.Wish,
    title: 'Happy Birthday!',
    canActivate: [stepGuard(WishStep.Wish)],
    loadComponent: () => import('./features/wish/wish-page').then((m) => m.WishPage),
  },
  { path: '**', redirectTo: AppRoute.Start },
];
