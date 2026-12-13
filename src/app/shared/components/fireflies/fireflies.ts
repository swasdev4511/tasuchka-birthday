import { Component } from '@angular/core';
import { RandomUtil } from '../../../core/classes';

const FIREFLY_COUNT = 9;

/**
 * A few warm fireflies wandering in small loops and softly glowing. Pure CSS (transform + opacity,
 * no filters or shadows), so it costs almost nothing on phones.
 */
@Component({
  selector: 'app-fireflies',
  styleUrl: './fireflies.scss',
  templateUrl: './fireflies.html',
  host: { 'aria-hidden': 'true' },
})
export class Fireflies {
  protected readonly flies = Array.from({ length: FIREFLY_COUNT }, (_, id) => ({
    id,
    left: RandomUtil.between(5, 92),
    top: RandomUtil.between(6, 88),
    size: RandomUtil.between(0.9, 1.6),
    drift: RandomUtil.between(10, 20),
    glow: RandomUtil.between(2.4, 4.2),
    // Negative delays so they are already mid-flight on load.
    driftDelay: -RandomUtil.between(0, 20),
    glowDelay: -RandomUtil.between(0, 4),
    dx: RandomUtil.between(14, 34),
    dy: RandomUtil.between(14, 34),
  }));
}
