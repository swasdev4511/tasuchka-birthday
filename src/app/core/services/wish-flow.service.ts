import { computed, inject, Service, signal } from '@angular/core';
import { WishStep } from '../enums';
import { NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { WISH_FLOW } from '../constants/flow.constant';

@Service()
export class WishFlowService {

    private readonly router = inject(Router);
    private readonly unlocked = signal(WishStep.Balloons);

    private readonly url = toSignal(
        this.router.events.pipe(
            filter(event => event instanceof NavigationEnd),
            map((event) => event.urlAfterRedirects)
        ), { initialValue: this.router.url}
    );

    readonly steps = WISH_FLOW;
    readonly currentStep = computed(() => {
        const path = this.url().split(/[?#]/)[0].replace(/^\//, '');
        return WISH_FLOW.find((item: { route: string; }) => item.route === path)?.step ?? WishStep.Start;
    });

    isUnlocked(step: number): boolean {
        return step <= this.unlocked();
    }

    advance(from: WishStep): Promise<boolean> {
        const next = from + 1;
        this.unlocked.update((current) => Math.max(current, next));
        return this.goTo(next);
    }

    goTo(step: WishStep): Promise<boolean> {
        const target = WISH_FLOW.find((item) => item.step === step) ?? WISH_FLOW[0];
        return this.router.navigate(['/',target.route]);
    }

    restart(): Promise<boolean> {
        this.unlocked.set(WishStep.Balloons);
        return this.goTo(WishStep.Balloons);
    }
}
