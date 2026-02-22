export abstract class Entity<ID> {
  protected constructor(public readonly id: ID) {}

  public equals(other: Entity<ID>): boolean {
    if (this === other) return true;
    return this.id === other.id;
  }
}
