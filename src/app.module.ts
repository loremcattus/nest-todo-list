import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';
import { envs } from './common/configs';

@Module({
  imports: [
    TasksModule,
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: envs.DB_FILE,
      autoLoadEntities: true,
      synchronize: !envs.IS_PROD,
    }),
  ],
})
export class AppModule {}
