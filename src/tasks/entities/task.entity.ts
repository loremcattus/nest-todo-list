import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { generateCheckConstraint } from 'src/common/helpers/check-constraint';
import { TaskStatuses } from '../constants';

/**
 * Valid column types for sqlite https://typeorm.io/docs/drivers/sqlite/#column-types
 */

@Entity('tasks')
@Check(generateCheckConstraint(TaskStatuses, 'status'))
export class Task {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column('varchar', { length: 100 })
  titulo: string;

  @Column('varchar', { length: 500, nullable: true })
  descripcion?: string;

  @Column('varchar', { default: TaskStatuses.PENDING })
  status: TaskStatuses;

  @CreateDateColumn()
  fechaCreacion: Date;

  @UpdateDateColumn()
  fechaActualizacion: Date;
}
