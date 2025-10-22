import { Component, input, output } from '@angular/core';
import { ITask } from '../../../core/interfaces';
import { TaskService } from '../../../core/services/task.service';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.component.html',
})
export class TaskListComponent { 
  outputTaskId = output<number>();
  tasks = input<ITask[]>();


  deleteTask(id: number) {
    this.outputTaskId.emit(id);
  }
}
