import { Injectable } from '@nestjs/common';
import { Todo } from './entities/todo.entity';
import { TodosRepository } from './todos.repository';

@Injectable()
export class InMemoryTodosRepository implements TodosRepository {
  private readonly todos = new Map<number, Todo>();
  private nextId = 1;

  async findAll() {
    return [...this.todos.values()];
  }

  async findById(id: number) {
    return this.todos.get(id);
  }

  async create(text: string) {
    const todo = new Todo(this.nextId++, text);
    this.todos.set(todo.id, todo);
    return todo;
  }

  async update(id: number, data: Partial<Omit<Todo, 'id'>>) {
    const todo = this.todos.get(id);
    if (!todo) return undefined;
    Object.assign(todo, data);
    return todo;
  }

  async delete(id: number) {
    return this.todos.delete(id);
  }
}
