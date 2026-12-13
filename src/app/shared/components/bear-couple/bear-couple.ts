import { Component, input } from '@angular/core';

export type BearSticker = 'flower' | 'birthday' | 'love';

/** A cute bear-couple sticker (image in public/stickers) that sways gently while a heart floats up. */
@Component({
  selector: 'app-bear-couple',
  styleUrl: './bear-couple.scss',
  templateUrl: './bear-couple.html',
  host: { 'aria-hidden': 'true' },
})
export class BearCouple {
  readonly sticker = input<BearSticker>('flower');
}
