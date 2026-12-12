import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeartsBackdrop } from './shared/components/hearts-backdrop/hearts-backdrop';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeartsBackdrop],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
