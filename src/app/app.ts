import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SoundService } from './core/services/sound.service';
import { HeartsBackdrop } from './shared/components/hearts-backdrop/hearts-backdrop';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeartsBackdrop],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  /** Created at startup so it can unlock audio on the very first tap, before any sound is needed. */
  private readonly sound = inject(SoundService);
}
