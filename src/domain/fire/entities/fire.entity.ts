export class Fire {
  constructor(
    public readonly id: number,
    public readonly location: string,
    public readonly severity: number,
    public readonly reportedAt: Date,
  ) {}
}
