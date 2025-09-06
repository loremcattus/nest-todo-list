import { IsEnum } from 'class-validator';
import { TaskStatuses } from '../constants';

export class UpdateTaskDto {
  @IsEnum(TaskStatuses)
  status: TaskStatuses;
}
