import { Directive, input, output } from '@angular/core';
import { CUT_DRAG_DEPTH } from '../../core/constants';

@Directive({
  selector: '[appCutDrag]',
  host: {
    '(pointerdown)' : 'onDown($event)',
    '(pointermove)' : 'onMove($event)',
    '(pointerup)' : 'onUp()',
    '(pointercancel)' : 'onUp()',
    '[style.touch-action]' : '"none"'

  }
})
export class CutDragDirective {
  readonly cutDragEnabled = input(true);
  readonly depth = input(CUT_DRAG_DEPTH);
  
  readonly dragProgress = output<number>();
  readonly dragEnd = output<number>();

  private startY: number | null = null;
  private progress = 0;


  protected onDown(event : PointerEvent) {
    if(!this.cutDragEnabled()) return;
    this.startY = event.clientY;
    this.progress = 0;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  protected onMove(event : PointerEvent) {
    if(this.startY == null) return;
    const travelled = ( event.clientY - this.startY) / this.depth();
    this.progress = Math.min(1, Math.max(0,travelled));
    this.dragProgress.emit(this.progress);
  }

  protected onUp() {
    if(this.startY === null) return;
    this.startY = null;
    this.dragEnd.emit(this.progress);
  }
}
