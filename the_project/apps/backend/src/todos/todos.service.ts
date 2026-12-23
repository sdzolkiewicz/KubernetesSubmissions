import { rename } from 'fs/promises';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import type { TodosRepository } from './todos.repository';
import { TODO_REPOSITORY } from './todos.repository';

@Injectable()
export class TodosService {
  constructor(
    @Inject(TODO_REPOSITORY) private readonly todos: TodosRepository,
  ) {}
  create(createTodoDto: CreateTodoDto) {
    return this.todos.create(createTodoDto.text);
  }

  findAll() {
    return this.todos.findAll();
  }

  async findOne(id: number) {
    const todo = await this.todos.findById(id);
    if (!todo) throw new NotFoundException(`Todo ${id} not found`);
    return todo;
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    return this.todos.update(id, updateTodoDto);
  }

  remove(id: number) {
    return this.todos.delete(id);
  }
}
