export class CreateTodoDto {
  constructor(
    public text: string,
    public completed = false,
  ) {}
}
