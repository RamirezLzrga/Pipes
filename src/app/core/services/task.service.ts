import { Injectable, signal, effect } from '@angular/core';
import { ITask } from '../interfaces';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // Signal para almacenar las tareas
  tasks = signal<ITask[]>([]);

  constructor() {
    // Cargar tareas del localStorage al inicializar
    this.tasks.set(this.loadTasksFromLocalStorage());
    
    // Efecto para guardar automáticamente cuando cambian las tareas
    effect(() => {
      const currentTasks = this.tasks();
      localStorage.setItem('tasks', JSON.stringify(currentTasks));
    });
  }

  // Agregar una nueva tarea
  addTask(task: ITask) {
    this.tasks.update(tasks => [...tasks, task]);
  }

  // Eliminar una tarea por ID
  removeTask(id: number) {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
  }

  // Cargar tareas desde localStorage
  private loadTasksFromLocalStorage(): ITask[] {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      return JSON.parse(tasks) as ITask[];
    }
    return [];
  }
}