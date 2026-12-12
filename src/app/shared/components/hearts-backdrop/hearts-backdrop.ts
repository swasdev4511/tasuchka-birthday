import { Component } from '@angular/core';
import { RandomUtil } from '../../../core/classes';

const HEART_COLORS = ['#ff4d79', '#ff8fab', '#ffc2d1', '#e879f9'] as const;
const HEART_COUNT = 18;

/** Soft hearts drifting upwards behind every page. Purely decorative. */
@Component({
  selector: 'app-hearts-backdrop',
  styleUrl: './hearts-backdrop.scss',
  templateUrl: './hearts-backdrop.html',
})
export class HeartsBackdrop {
  protected readonly hearts = Array.from({ length: HEART_COUNT }, (_, id) => ({
    id,
    left: RandomUtil.between(2, 98),
    size: RandomUtil.between(0.9, 2.4),
    duration: RandomUtil.between(14, 26),
    // Negative delay so the screen is already full of hearts on load.
    delay: -RandomUtil.between(0, 26),
    opacity: RandomUtil.between(0.12, 0.34),
    color: RandomUtil.pick(HEART_COLORS),
  }));
}
