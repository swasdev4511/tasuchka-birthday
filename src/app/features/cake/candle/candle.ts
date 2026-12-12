import { Component, input } from '@angular/core';

@Component({
  selector: 'app-candle',
  styleUrl: './candle.scss',
  templateUrl: './candle.html',
  host: {
    '[class.is-out]': '!lit()',
    '[style.--intensity]': 'intensity()',
  },
})
export class Candle {
  /** Whether the flame is burning. */
  readonly lit = input(true);
  /** 0 (calm) .. 1 (blown hard): bends and shrinks the flame. */
  readonly intensity = input(0);
}
