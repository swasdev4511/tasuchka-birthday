import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { Candle } from '../candle/candle';

@Component({
  imports: [Candle, NgTemplateOutlet],
  selector: 'app-cake-view',
  styleUrl: './cake-view.scss',
  templateUrl: './cake-view.html',
})
export class CakeView {
  readonly lit = input(true);
  readonly intensity = input(0);
  /** Show the cake already sliced. */
  readonly cut = input(false);
  /** How deep the knife has cut so far, in px (draws the cut line). */
  readonly cutDrop = input(0);

  protected readonly slices = ['left', 'mid', 'right'] as const;
}
