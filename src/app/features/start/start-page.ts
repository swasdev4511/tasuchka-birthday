import { Component, inject } from '@angular/core';
import { WishStep } from '../../core/enums';
import { HeartsMeet } from '../../shared/components/hearts-meet/hearts-meet';
import { PetalFall } from '../../shared/components/petal-fall/petal-fall';
import { CupidScene } from '../../shared/components/cupid-scene/cupid-scene';
import { WishFlowService } from '../../core/services/wish-flow.service';
import { WISH_CONFIG } from '../../core/tokens/wish-config.token';

@Component({
  imports: [CupidScene, HeartsMeet, PetalFall],
  selector: 'app-start-page',
  styleUrl: './start-page.scss',
  templateUrl: './start-page.html',
})
export class StartPage {
  private readonly flow = inject(WishFlowService);

  protected readonly config = inject(WISH_CONFIG);

  protected start(): void {
    void this.flow.advance(WishStep.Start);
  }
}
