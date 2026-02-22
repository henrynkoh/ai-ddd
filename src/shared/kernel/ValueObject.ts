export abstract class ValueObject<Props extends Record<string, unknown>> {
  protected constructor(protected readonly props: Props) {}

  public equals(other: ValueObject<Props>): boolean {
    if (this === other) return true;
    return JSON.stringify(this.props) === JSON.stringify(other.props);
  }
}
