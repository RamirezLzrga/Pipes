import { ITask } from "../../core/interfaces";
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-binding-page',
  imports: [CommonModule],
  templateUrl: './data-binding-page.component.html',
})
export class DataBindingPageComponent {

  // Variables
  title = 'Data Binding Page';
  text_field = signal('');
  messageError = signal('');
  tasks = signal<ITask[]>([]);

  // Métodos
  resetTask() {
    this.text_field.set('');
    this.messageError.set('');
  }

  deleteTask(id: number) {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
  }

  addTask() {
    if (!this.text_field().trim()) {  
      this.messageError.set('The task name is required');
      return;
    }

    const newTask: ITask = {
      id: this.tasks().length + 1,
      name: this.text_field()
    };

    this.tasks.update(tasks => [...tasks, newTask]);
    this.resetTask();
  }
}
          