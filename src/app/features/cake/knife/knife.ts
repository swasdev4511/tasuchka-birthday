import { Component, input } from '@angular/core';

@Component({
  selector: 'app-knife',
  styleUrl: './knife.scss',
  templateUrl: './knife.html',
  host: {
    '[style.transform]': '"translate(-50%, " + drop() + "px)"',
    '[class.is-smooth]': 'smooth()',
    '[class.is-disabled]': '!enabled()',
    '[class.is-hinting]': 'enabled() && drop() === 0',
    role: 'img',
    'aria-label': 'Cake knife',
  },
})
export class Knife {
  /** How far the knife has travelled down, in px. */
  readonly drop = input(0);
  /** Animate position changes (release / auto-cut) instead of following the pointer 1:1. */
  readonly smooth = input(false);
  readonly enabled = input(true);
}
