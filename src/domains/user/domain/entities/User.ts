import { Entity } from "@/shared/kernel/Entity";
import { Guard } from "@/shared/kernel/Guard";
import { Email } from "../value-objects/Email";

export class User extends Entity<string> {
  private constructor(
    id: string,
    public readonly email: Email,
    public name: string,
    public readonly createdAt: Date,
  ) {
    super(id);
  }

  public static create(params: {
    id: string;
    email: string;
    name: string;
    createdAt?: Date;
  }): User {
    Guard.againstEmptyString(params.id, "id");
    Guard.againstEmptyString(params.name, "name");

    return new User(
      params.id,
      Email.create(params.email),
      params.name.trim(),
      params.createdAt ?? new Date(),
    );
  }

  public updateName(newName: string): void {
    Guard.againstEmptyString(newName, "newName");
    this.name = newName.trim();
  }
}
