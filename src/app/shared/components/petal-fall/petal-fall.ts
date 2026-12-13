import { Component } from '@angular/core';
import { RandomUtil } from '../../../core/classes';

const PETAL_COUNT = 16;

/**
 * Lightweight phone-friendly decoration: rose petals drifting down the screen. Pure CSS animation
 * (transform + opacity only), so it stays smooth on phones where the full cupid scene doesn't.
 */
@Component({
  selector: 'app-petal-fall',
  styleUrl: './petal-fall.scss',
  templateUrl: './petal-fall.html',
  host: { 'aria-hidden': 'true' },
})
export class PetalFall {
  protected readonly petals = Array.from({ length: PETAL_COUNT }, (_, id) => ({
    id,
    left: RandomUtil.between(2, 96),
    scale: RandomUtil.between(0.7, 1.3),
    duration: RandomUtil.between(9, 16),
    // Negative delay so petals are already mid-air on load.
    delay: -RandomUtil.between(0, 16),
    sway: RandomUtil.between(18, 46),
    spin: RandomUtil.between(180, 540),
  }));
}
