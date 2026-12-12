import { computed, Service, signal } from '@angular/core';
import { CakeStage } from '../enums';
import { CAKE_INSTRUCTIONS } from '../constants/cake.constant';

@Service()
export class CakeService {

    private readonly state = signal(CakeStage.Lit);

    readonly stage = this.state.asReadonly();
    readonly isLit = computed(() => this.state() === CakeStage.Lit);
    readonly canCut = computed(() => this.state() === CakeStage.Blown);
    readonly instruction = computed(() => {
        return CAKE_INSTRUCTIONS[this.state()];
    });

    blownOut() {
        this.moveFrom(CakeStage.Lit, CakeStage.Blown);
    }

    startCut() {
        this.moveFrom(CakeStage.Blown, CakeStage.Cutting);
    }

    cancelCut() {
        this.moveFrom(CakeStage.Cutting, CakeStage.Blown);
    }

    finishCut() {
        this.moveFrom(CakeStage.Cutting, CakeStage.Cut);
    }

    private moveFrom(from: CakeStage, to: CakeStage) {
        if (this.state() === from) {
            this.state.set(to);
        }
    }

}
