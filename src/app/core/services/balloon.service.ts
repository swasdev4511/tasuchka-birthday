import { computed, inject, Injectable, Service, signal } from '@angular/core';
import { WISH_CONFIG } from '../tokens/wish-config.token';
import { BALLOON_LAYOUT } from '../constants';
import { BalloonModel } from '../models';


@Injectable()
export class Balloonservice {
private readonly words = inject(WISH_CONFIG).words;
private readonly state = signal(this.createBalloons());

readonly balloons = this.state.asReadonly();
readonly poppedcount = computed(() => this.state().filter((b) => b.isPopped).length);
readonly allPopped = computed(() => this.poppedcount() === this.state().length);

/** Words revealed so far, in reveal order - whichever balloon is popped. */
readonly revealedwords = computed(() => this.words.slice(0, this.poppedcount()));

/** Pops a balloon and returns ‘true if it was still floating. */
pop(id: number): boolean {
    const target = this.state().find((b) => b.id == id);
    if (!target || target.isPopped) return false;
    const word = this.words[this.poppedcount()];
    this.state.update((list) => list.map((b) => (b.id === id ? b.pop(word) : b)));
    return true; 
}
reset(): void {
    this.state.set (this.createBalloons()); 
}

private createBalloons() {
    return BALLOON_LAYOUT.map((layout, i) => new BalloonModel(i, layout.color, layout.corner));
}

}