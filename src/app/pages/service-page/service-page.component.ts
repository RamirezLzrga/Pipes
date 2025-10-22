import { ITask } from '../../core/interfaces';
import { TaskListComponent } from '../../shared/components/task-list/task-list.component';
import { TaskComponent } from '../../shared/components/task/task.component';
import { TaskService } from './../../core/services/task.service';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-service-page',
  imports: [TaskComponent, TaskListComponent],
  templateUrl: './service-page.component.html',
})
export class ServicePageComponent { 
  TaskService = inject(TaskService);

  addNewTask(task: ITask) {
    this.TaskService.addTask(task);
  }

  remoteTask(id: number) {
    this.TaskService.removeTask(id);
  }
}
