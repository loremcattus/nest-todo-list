import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { Task } from './entities/task.entity';
import { TaskStatuses } from './constants';

@WebSocketGateway({ cors: true })
export class TasksGateway {
  @WebSocketServer() private server: Server;

  private readonly created = 'newTask';
  private readonly updated = 'taskUpdated';
  private readonly deleted = 'taskDeleted';

  taskCreated(task: Task): void {
    this.server.emit(this.created, task);
  }

  taskUpdated(payload: { id: number; status: TaskStatuses }): void {
    this.server.emit(this.updated, payload);
  }

  taskDeleted(taskId: number): void {
    this.server.emit(this.deleted, taskId);
  }
}
