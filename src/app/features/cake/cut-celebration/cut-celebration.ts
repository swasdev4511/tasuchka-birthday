import { Component } from '@angular/core';

interface ISpark {
  readonly glyph: string;
  readonly x: number;
  readonly y: number;
  readonly color: string;
}

/** Hearts and sparkles that pop above the freshly cut cake. */
@Component({
  selector: 'app-cut-celebration',
  styleUrl: './cut-celebration.scss',
  templateUrl: './cut-celebration.html',
})
export class CutCelebration {
  protected readonly sparks: readonly ISpark[] = [
    { glyph: '✦', x: 24, y: 30, color: '#ff9a3c' },
    { glyph: '♥', x: 34, y: 20, color: '#ee6b6e' },
    { glyph: '✦', x: 45, y: 13, color: '#ffe066' },
    { glyph: '♥', x: 57, y: 15, color: '#ff5e6c' },
    { glyph: '✦', x: 68, y: 22, color: '#ffc542' },
    { glyph: '✦', x: 77, y: 33, color: '#ff9a3c' },
  ];
}
