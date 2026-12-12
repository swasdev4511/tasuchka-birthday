import { Component, DestroyRef, inject } from '@angular/core';
import { WishStep } from '../../core/enums';
import { Balloonservice } from '../../core/services/balloon.service';
import { SoundService } from '../../core/services/sound.service';
import { WishFlowService } from '../../core/services/wish-flow.service';
import { WISH_CONFIG } from '../../core/tokens/wish-config.token';
import { BalloonItem } from './balloon-item/balloon-item';

@Component({
  imports: [BalloonItem],
  selector: 'app-balloons-page',
  providers: [Balloonservice],
  styleUrl: './balloons-page.scss',
  templateUrl: './balloons-page.html',
})
export class BalloonsPage {
  private readonly flow = inject(WishFlowService);
  private readonly sound = inject(SoundService);

  protected readonly config = inject(WISH_CONFIG);
  protected readonly balloons = inject(Balloonservice);

  /** One slot per word of the secret message. */
  protected readonly slots = this.config.words.map((_, i) => i);

  constructor() {
    inject(DestroyRef).onDestroy(() => this.balloons.reset());
  }

  protected toCake(): void {
    void this.flow.advance(WishStep.Balloons);
  }

  protected onPop(id: number): void {
    if (this.balloons.pop(id)) {
      this.sound.pop();
    }
  }
}
