import { Component, input, output } from '@angular/core';
import { BalloonModel } from '../../../core/models';
import { BURST_SHARDS } from '../../../core/constants';

@Component({
  imports: [],
  selector: 'app-balloon-item',
  styleUrl: './balloon-item.scss',
  host: {
    '[attr.data-corner]': 'balloon().corner',
    '[style.--balloon]': 'balloon().color',
    // Negative delay desynchronises the float so balloons don't bob in unison.
    '[style.--delay]': '(balloon().id * -0.9) + "s"',
  },
  templateUrl: './balloon-item.html',
})
export class BalloonItem {
  readonly balloon = input.required<BalloonModel>();
  readonly popped = output<number>();

  protected readonly shards = Array.from({ length: BURST_SHARDS }, (_, i) => i);

  protected pop() {
    if (!this.balloon().isPopped) {
      this.popped.emit(this.balloon().id);
    }
  }
}
