import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-structural-directives',
  imports: [],
  templateUrl: './structural-directives.component.html',
})
export class StructuralDirectivesComponent {

  // conditional if

  isvisible = signal(true);

  toggleVisibility() {
    this.isvisible.update(v => !v);
  }

  // conditional switch
  viewMode = signal<'none' | 'list' | 'grid'>('none');

  setViewMode(mode: 'none' | 'list' | 'grid') {
    this.viewMode.set(mode);
  }

  //cycle for loop

  users = signal([
    { id: 1, name: 'Alice', role: 'admin' },
    { id: 2, name: 'Bob', role: 'user' }, 
    { id: 3, name: 'Charlie', role: 'user' },
  ]);

  }