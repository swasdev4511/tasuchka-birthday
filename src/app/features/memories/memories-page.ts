import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { MEMORY_PHOTOS, MEMORY_ROWS_NARROW, MEMORY_ROWS_WIDE } from '../../core/constants';
import { WishStep } from '../../core/enums';
import { WishFlowService } from '../../core/services/wish-flow.service';
import { WISH_CONFIG } from '../../core/tokens/wish-config.token';

/** How far the wire sags in the middle, in rem. */
const SAG_REM = 3;

@Component({
  selector: 'app-memories-page',
  styleUrl: './memories-page.scss',
  templateUrl: './memories-page.html',
})
export class MemoriesPage {
  private readonly flow = inject(WishFlowService);

  protected readonly config = inject(WISH_CONFIG);
  protected readonly sag = SAG_REM;

  private readonly wide = signal(true);

  /** Photos grouped per wire, each with how far down the wire it hangs at its position. */
  protected readonly rows = computed(() => {
    const layout = this.wide() ? MEMORY_ROWS_WIDE : MEMORY_ROWS_NARROW;
    let next = 0;
    return layout.map((count) => {
      const photos = MEMORY_PHOTOS.slice(next, next + count);
      next += count;
      return photos.map((photo, i) => {
        // Frames are spaced evenly, so frame i sits at x = (i + 0.5) / count along the wire.
        const x = (i + 0.5) / count;
        // The wire is a parabola: highest at both ends, lowest in the middle.
        const drop = (4 * x * (1 - x)) * SAG_REM;
        return { ...photo, drop, delay: (next - count + i) * 0.18 };
      });
    });
  });

  constructor() {
    const query = window.matchMedia('(min-width: 700px)');
    this.wide.set(query.matches);
    const onChange = (e: MediaQueryListEvent) => this.wide.set(e.matches);
    query.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => query.removeEventListener('change', onChange));
  }

  protected next(): void {
    void this.flow.advance(WishStep.Memories);
  }
}
