import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RandomUtil } from '../../../core/classes';

/** One full shoot-and-burst loop, in seconds. Keep in sync with the keyframe percentages in the SCSS. */
const CYCLE_S = 12;
/** The heart bursts at this point of the cycle (0..1); the petals start falling here. */
const BURST_AT = 0.4;

const OUTER_RING = 38;
const INNER_RING = 24;
const STRAY_PETALS = 14;

interface IPetalSeed {
  readonly id: number;
  /** Where the petal comes to rest: a point of the petal heart (-1..1, y up), or a stray spot along the floor. */
  readonly kind: 'heart' | 'stray';
  readonly hx: number;
  readonly hy: number;
  readonly sx: number;
  readonly sy: number;
  readonly scale: number;
  readonly land: number;
  readonly delay: number;
}

export interface IPetal {
  readonly id: number;
  /** Offset from the burst heart to where the petal lands, in px. */
  readonly tx: number;
  readonly ty: number;
  readonly scale: number;
  readonly land: number;
  readonly delay: number;
}

/** Points of a heart outline, normalised to roughly -1..1 (y pointing up). */
function heartPoints(count: number, size: number): { hx: number; hy: number }[] {
  return Array.from({ length: count }, (_, i) => {
    const t = (i / count) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return { hx: (x / 17) * size, hy: ((y + 2.5) / 17) * size };
  });
}

/**
 * Decorative scene: a little cupid in the bottom-left corner shoots an arrow at a beating heart in
 * the top-right corner. The heart bursts, rose petals drift down and settle into a heart-shaped
 * pile on the ground. Loops forever and ignores the pointer.
 */
@Component({
  selector: 'app-cupid-scene',
  styleUrl: './cupid-scene.scss',
  templateUrl: './cupid-scene.html',
  host: {
    '[style.--cycle.s]': 'cycle',
    '[style.--aim.deg]': 'aim()',
    '[style.--dist.px]': 'dist()',
    'aria-hidden': 'true',
  },
})
export class CupidScene {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly pivot = viewChild.required<ElementRef<HTMLElement>>('pivot');
  private readonly target = viewChild.required<ElementRef<HTMLElement>>('target');
  private readonly arrow = viewChild.required<ElementRef<SVGElement>>('arrow');

  protected readonly cycle = CYCLE_S;
  /** Angle from the bow to the heart, in degrees (negative = pointing up). */
  protected readonly aim = signal(-30);
  /** How far the arrow has to travel along that angle, in px. */
  protected readonly dist = signal(400);
  protected readonly petals = signal<readonly IPetal[]>([]);

  /** Random-but-fixed properties of every petal; the landing spots are worked out on measure. */
  private readonly seeds: readonly IPetalSeed[] = [
    ...heartPoints(OUTER_RING, 1).map((p) => ({ kind: 'heart' as const, ...p })),
    ...heartPoints(INNER_RING, 0.58).map((p) => ({ kind: 'heart' as const, ...p })),
    ...Array.from({ length: STRAY_PETALS }, () => ({ kind: 'stray' as const, hx: 0, hy: 0 })),
  ].map((p, id) => ({
    id,
    ...p,
    sx: RandomUtil.between(0.02, 0.98),
    sy: RandomUtil.between(0, 1),
    scale: RandomUtil.between(0.8, 1.2),
    land: RandomUtil.between(0, 360),
    delay: CYCLE_S * BURST_AT + RandomUtil.between(0, 1.8),
  }));

  constructor() {
    afterNextRender(() => {
      this.measure();
      // Re-aim whenever the layout changes (window resize, rotation).
      const observer = new ResizeObserver(() => this.measure());
      observer.observe(this.host.nativeElement);
      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** Points the bow at the heart, sizes the arrow's flight and works out where each petal lands. */
  private measure(): void {
    const scene = this.host.nativeElement.getBoundingClientRect();
    const pivot = this.pivot().nativeElement.getBoundingClientRect();
    const target = this.target().nativeElement.getBoundingClientRect();
    // The arrow is an SVG element, so read its laid-out width from the computed style.
    const arrowLength = parseFloat(getComputedStyle(this.arrow().nativeElement).width);

    const originX = target.left + target.width / 2;
    const originY = target.top + target.height / 2;
    const dx = originX - pivot.left;
    const dy = originY - pivot.top;

    this.aim.set(Math.atan2(dy, dx) * (180 / Math.PI));
    // The arrow tip rests 3/4 of its length ahead of the pivot; stop a little inside the heart.
    this.dist.set(Math.hypot(dx, dy) - arrowLength * 0.75 - target.width * 0.2);

    // The petal heart lies on the ground, centred at the bottom of the scene.
    const size = Math.min(scene.width * 0.2, 200);
    const centreX = scene.left + scene.width / 2;
    const centreY = scene.bottom - size * 0.52 - Math.max(10, scene.height * 0.025);

    this.petals.set(
      this.seeds.map((seed) => {
        const x = seed.kind === 'heart' ? centreX + (seed.hx * size) / 2 : scene.left + seed.sx * scene.width;
        const y = seed.kind === 'heart' ? centreY - (seed.hy * size) / 2 : scene.bottom - 10 - seed.sy * 14;
        return {
          id: seed.id,
          tx: x - originX,
          ty: y - originY,
          scale: seed.scale,
          land: seed.land,
          delay: seed.delay,
        };
      }),
    );
  }
}
