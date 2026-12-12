import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { AppRoute, WishStep } from '../enums';
import { inject } from '@angular/core';
import { WishFlowService } from '../services/wish-flow.service';

export const stepGuard = (step : WishStep): CanActivateFn => {
  return () => {
    if(inject(WishFlowService).isUnlocked(step)) return true;
    const router = inject(Router);
    return new RedirectCommand(router.parseUrl(`/${AppRoute.Balloons}`));
  }
}