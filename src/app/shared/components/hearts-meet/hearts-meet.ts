import { Component } from '@angular/core';

/**
 * Two little hearts drift towards each other, touch, pulse and pop a ring. About 6s per loop.
 * Pure CSS (transform + opacity), three animated elements, so it is nearly free on phones.
 */
@Component({
  selector: 'app-hearts-meet',
  styleUrl: './hearts-meet.scss',
  templateUrl: './hearts-meet.html',
  host: { 'aria-hidden': 'true' },
})
export class HeartsMeet {}
