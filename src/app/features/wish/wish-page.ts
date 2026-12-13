import { Component, DestroyRef, inject } from '@angular/core';
import { HAPPY_BIRTHDAY_MELODY, HEADLINE_WORDS, MELODY_TEMPO } from '../../core/constants';
import { WishFlowService } from '../../core/services/wish-flow.service';
import { SoundService } from '../../core/services/sound.service';
import { WISH_CONFIG } from '../../core/tokens/wish-config.token';
import { BearCouple } from '../../shared/components/bear-couple/bear-couple';
import { Confetti } from './confetti/confetti';

/** How many times the song plays on its own when the page opens. */
const AUTO_PLAY_REPEATS = 2;

@Component({
  imports: [BearCouple, Confetti],
  selector: 'app-wish-page',
  styleUrl: './wish-page.scss',
  templateUrl: './wish-page.html',
})
export class WishPage {
  protected readonly sound = inject(SoundService);

  private readonly flow = inject(WishFlowService);

  protected readonly config = inject(WISH_CONFIG);
  /** Headline split into letters so they can drop in one after another (H, a, p, p, y…). */
  protected readonly headline = HEADLINE_WORDS.map((word, wi, words) => {
    const offset = words.slice(0, wi).reduce((sum, w) => sum + w.length, 0);
    return { word, letters: [...word].map((char, i) => ({ char, index: offset + i })) };
  });

  constructor() {
    // Greet the visitor with the song, twice. The click that opened this page already unlocked audio.
    this.sound.playMelody(HAPPY_BIRTHDAY_MELODY, MELODY_TEMPO, AUTO_PLAY_REPEATS);
    inject(DestroyRef).onDestroy(() => this.sound.stopMelody());
  }

  protected replaySong(): void {
    this.sound.playMelody(HAPPY_BIRTHDAY_MELODY);
  }

  protected startOver(): void {
    void this.flow.restart();
  }
}
