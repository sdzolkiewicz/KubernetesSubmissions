export class Todo {
  constructor(
    public readonly id: number,
    public text: string,
    public completed = false,
  ) {}
}
