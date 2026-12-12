import { Component } from '@angular/core';
import { ConfettiGenerator } from '../../../core/classes';
import { CONFETTI_COLORS, CONFETTI_COUNT } from '../../../core/constants';

@Component({
  selector: 'app-confetti',
  styleUrl: './confetti.scss',
  templateUrl: './confetti.html',
})
export class Confetti {
  protected readonly pieces = new ConfettiGenerator(CONFETTI_COLORS).generate(CONFETTI_COUNT);
}
