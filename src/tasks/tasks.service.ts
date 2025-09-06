import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { errorHandler } from 'src/common/helpers/handle-error.helper';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksGateway } from './tasks.gateway';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,

    private readonly tasksGateway: TasksGateway,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    try {
      const task = this.taskRepository.create({ ...createTaskDto });
      await this.taskRepository.save(task);
      this.tasksGateway.taskCreated(task);
      return task;
    } catch (error) {
      return errorHandler({ error, logger: this.logger });
    }
  }

  findAll(): Promise<Task[]> {
    try {
      return this.taskRepository.find();
    } catch (error) {
      return errorHandler({ error, logger: this.logger });
    }
  }

  async findOne(id: number): Promise<Task> {
    try {
      const task = await this.taskRepository.findOneBy({ id });
      if (!task)
        throw new NotFoundException(`Task with id #${id} was not found`);
      return task;
    } catch (error) {
      return errorHandler({ error, logger: this.logger });
    }
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    try {
      const result = await this.taskRepository.update(id, {
        ...updateTaskDto,
      });

      if (result.affected === 0)
        throw new NotFoundException(`Task with id #${id} was not found`);
      this.tasksGateway.taskUpdated({ id, status: updateTaskDto.status });
      return this.findOne(id);
    } catch (error) {
      return errorHandler({ error, logger: this.logger });
    }
  }

  async remove(id: number): Promise<string> {
    try {
      await this.taskRepository.delete(id);
      this.tasksGateway.taskDeleted(id);
      return `Task with id #${id} was removed`;
    } catch (error) {
      return errorHandler({ error, logger: this.logger });
    }
  }
}
