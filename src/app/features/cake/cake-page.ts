import { DecimalPipe } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { CUT_COMPLETE_AT, CUT_DRAG_DEPTH, CUT_FINISH_MS, DEFAULT_BLOW_OPTIONS } from '../../core/constants';
import { CakeStage, MicStatus, WishStep } from '../../core/enums';
import { BlowDetectorService } from '../../core/services/blow-detector.service';
import { CakeService } from '../../core/services/cake.service';
import { SoundService } from '../../core/services/sound.service';
import { WishFlowService } from '../../core/services/wish-flow.service';
import { CutDragDirective } from '../../shared/directives/cut-drag.directive';
import { CakeView } from './cake-view/cake-view';
import { CutCelebration } from './cut-celebration/cut-celebration';
import { Knife } from './knife/knife';

@Component({
  imports: [CakeView, Knife, CutCelebration, CutDragDirective, DecimalPipe],
  selector: 'app-cake-page',
  // Provided per page so the microphone is released when leaving the route.
  providers: [CakeService, BlowDetectorService],
  styleUrl: './cake-page.scss',
  templateUrl: './cake-page.html',
})
export class CakePage {
  private readonly flow = inject(WishFlowService);
  private readonly sound = inject(SoundService);

  protected readonly cake = inject(CakeService);
  protected readonly blow = inject(BlowDetectorService);
  protected readonly MicStatus = MicStatus;
  protected readonly CakeStage = CakeStage;
  protected readonly dragDepth = CUT_DRAG_DEPTH;

  /** 0..1 knife travel through the cake. */
  protected readonly cutProgress = signal(0);
  protected readonly dragging = signal(false);
  protected readonly knifeDrop = computed(() => this.cutProgress() * CUT_DRAG_DEPTH);

  private finishTimer: ReturnType<typeof setTimeout> | undefined;

  /** Microphone level mapped so that 1 means "loud enough to blow out the candle". */
  protected readonly meterFill = computed(() =>
    Math.min(1, this.blow.level() / DEFAULT_BLOW_OPTIONS.threshold),
  );

  protected readonly isListening = computed(() => this.blow.status() === MicStatus.Listening);

  protected readonly statusText = computed(() => {
    switch (this.blow.status()) {
      case MicStatus.Requesting:
        return 'Allow microphone access to continue…';
      case MicStatus.Listening:
        return this.blow.attempts() > 0
          ? `Почти получилось! Подуй чуть сильнее 💨 (${this.blow.attempts()} из ${DEFAULT_BLOW_OPTIONS.maxAttempts})`
          : '';
      case MicStatus.Denied:
        return 'Couldn’t use the mic. Tap to try again.';
      case MicStatus.Unsupported:
        return 'No microphone found. Tap to try again.';
      default:
        return '';
    }
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.finishTimer));
  }

  protected startBlowing(): void {
    void this.blow.listen(() => this.cake.blownOut());
  }

  protected onDrag(progress: number): void {
    if (progress > 0 && this.cake.canCut()) {
      this.cake.startCut();
      this.dragging.set(true);
    }
    if (this.dragging()) this.cutProgress.set(progress);
  }

  protected onDragEnd(progress: number): void {
    if (!this.dragging()) return;
    this.dragging.set(false);
    if (progress >= CUT_COMPLETE_AT) {
      this.completeCut();
    } else {
      this.cake.cancelCut();
      this.cutProgress.set(0);
    }
  }

  /** Fallback for people who would rather not drag. */
  protected autoCut(): void {
    if (!this.cake.canCut()) return;
    this.cake.startCut();
    this.completeCut();
  }

  protected openMemories(): void {
    void this.flow.advance(WishStep.Cake);
  }

  private completeCut(): void {
    this.cutProgress.set(1);
    this.finishTimer = setTimeout(() => {
      this.cake.finishCut();
      this.sound.applause();
    }, CUT_FINISH_MS);
  }
}
