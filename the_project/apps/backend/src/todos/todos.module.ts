import { Module } from '@nestjs/common';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';
import { InMemoryTodosRepository } from './in-memory-todos.repository';
import { TODO_REPOSITORY } from './todos.repository';

@Module({
  controllers: [TodosController],
  providers: [
    TodosService,
    { provide: TODO_REPOSITORY, useClass: InMemoryTodosRepository },
  ],
})
export class TodosModule {}
