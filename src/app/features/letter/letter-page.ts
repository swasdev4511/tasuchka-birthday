import { Component, computed, DestroyRef, effect, ElementRef, inject, signal, viewChild } from '@angular/core';
import {
  LETTER_CHAR_MS,
  LETTER_OPEN_MS,
  LETTER_PARAGRAPH_PAUSE_MS,
  LETTER_PUNCT_PAUSE_MS,
  LOVE_LETTER,
} from '../../core/constants';
import { WishStep } from '../../core/enums';
import { BearCouple } from '../../shared/components/bear-couple/bear-couple';
import { WishFlowService } from '../../core/services/wish-flow.service';
import { WISH_CONFIG } from '../../core/tokens/wish-config.token';

/** Pause before the envelope opens by itself, so the closed envelope is seen first (ms). */
const AUTO_OPEN_DELAY_MS = 900;

type Stage = 'closed' | 'opening' | 'reading';

@Component({
  imports: [BearCouple],
  selector: 'app-letter-page',
  styleUrl: './letter-page.scss',
  templateUrl: './letter-page.html',
})
export class LetterPage {
  private readonly flow = inject(WishFlowService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private timer: ReturnType<typeof setTimeout> | undefined;
  private autoOpenTimer: ReturnType<typeof setTimeout> | undefined;

  /** The scrollable sheet of paper; only this scrolls, never the page. */
  private readonly paper = viewChild<ElementRef<HTMLElement>>('paper');

  protected readonly config = inject(WISH_CONFIG);
  protected readonly stage = signal<Stage>('closed');

  // Split into graphemes so multi-part emoji (👸🏻, 🫂) appear whole instead of piece by piece.
  private readonly segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
  protected readonly paragraphs = LOVE_LETTER.map((p) => ({
    ...p,
    graphemes: [...this.segmenter.segment(p.text)].map((s) => s.segment),
  }));

  /** Cumulative character index at which each paragraph ends. */
  private readonly ends = this.paragraphs.reduce<number[]>(
    (acc, p) => [...acc, (acc.at(-1) ?? 0) + p.graphemes.length],
    [],
  );
  private readonly total = this.ends.at(-1) ?? 0;

  /** Number of characters written so far. */
  private readonly progress = signal(0);

  /** The text of each paragraph written so far ('' until the pen reaches it). */
  protected readonly written = computed(() => {
    const n = this.progress();
    return this.paragraphs.map((p, i) => {
      const start = i === 0 ? 0 : this.ends[i - 1];
      const shown = Math.min(Math.max(n - start, 0), p.graphemes.length);
      return p.graphemes.slice(0, shown).join('');
    });
  });

  protected readonly done = computed(() => this.progress() >= this.total);
  protected readonly activeIndex = computed(() => {
    const idx = this.ends.findIndex((end) => this.progress() < end);
    return idx === -1 ? this.paragraphs.length - 1 : idx;
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.timer);
      clearTimeout(this.autoOpenTimer);
    });

    // The envelope opens on its own as soon as the screen appears.
    this.autoOpenTimer = setTimeout(() => this.open(), AUTO_OPEN_DELAY_MS);

    // Follow the pen: whenever the text being written drifts near the bottom edge, scroll down a little.
    effect(() => {
      this.progress();
      if (this.stage() !== 'reading' || this.done()) return;
      setTimeout(() => this.followPen(), 30);
    });

    // Once the letter is finished, settle at the end of it (the button below never moves).
    effect(() => {
      if (!this.done() || this.stage() !== 'reading') return;
      setTimeout(() => {
        const box = this.paper()?.nativeElement;
        box?.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
      }, 300);
    });
  }

  protected open(): void {
    if (this.stage() !== 'closed') return;
    this.stage.set('opening');
    this.timer = setTimeout(() => {
      this.stage.set('reading');
      this.write();
    }, LETTER_OPEN_MS);
  }

  protected skip(): void {
    clearTimeout(this.timer);
    this.progress.set(this.total);
  }

  protected makeAWish(): void {
    void this.flow.advance(WishStep.Letter);
  }

  private followPen(): void {
    const box = this.paper()?.nativeElement;
    const line = box?.querySelector('.is-writing');
    if (!box || !line) return;
    const bottomMargin = 48;
    const overflow = line.getBoundingClientRect().bottom - (box.getBoundingClientRect().bottom - bottomMargin);
    if (overflow > 4) {
      box.scrollBy({ top: overflow, behavior: 'smooth' });
    }
  }

  private write(): void {
    if (this.progress() >= this.total) return;
    this.progress.update((n) => n + 1);

    const n = this.progress();
    const char = this.paragraphs.flatMap((p) => p.graphemes)[n - 1];
    const delay = this.ends.includes(n)
      ? LETTER_PARAGRAPH_PAUSE_MS
      : /[.,!?—]/.test(char)
        ? LETTER_PUNCT_PAUSE_MS
        : LETTER_CHAR_MS;
    this.timer = setTimeout(() => this.write(), delay);
  }
}
