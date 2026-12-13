import { Component, input } from '@angular/core';

export type BearMood = 'idle' | 'hug' | 'cheer';

/**
 * A little couple of round, blushing cartoon bears (original artwork, drawn as inline SVG).
 * CSS-only animation (transform + opacity): they sway, blink and float a heart between them.
 */
@Component({
  selector: 'app-bear-couple',
  styleUrl: './bear-couple.scss',
  templateUrl: './bear-couple.html',
  host: { '[class]': '"mood-" + mood()', 'aria-hidden': 'true' },
})
export class BearCouple {
  readonly mood = input<BearMood>('idle');
}
