import { Todo } from './entities/todo.entity';

export interface TodosRepository {
  findAll(): Promise<Todo[]>;
  findById(id: number): Promise<Todo | undefined>;
  create(text: string): Promise<Todo>;
  update(
    id: number,
    data: Partial<Omit<Todo, 'id'>>,
  ): Promise<Todo | undefined>;
  delete(id: number): Promise<boolean>;
}

export const TODO_REPOSITORY = Symbol('TODO_REPOSITORY');
