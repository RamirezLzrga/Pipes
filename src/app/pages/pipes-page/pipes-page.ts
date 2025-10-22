import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-pipes-page',
  imports: [],
  template: `<p>pipes-page works!</p>`,
  styleUrl: './pipes-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PipesPage { }
