import { Guard } from "@/shared/kernel/Guard";
import { ValueObject } from "@/shared/kernel/ValueObject";

type EmailProps = { value: string };

export class Email extends ValueObject<EmailProps> {
  private constructor(value: string) {
    super({ value });
  }

  public static create(value: string): Email {
    Guard.againstEmptyString(value, "email");
    const normalized = value.trim().toLowerCase();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
    if (!isValid) throw new Error("Invalid email format");
    return new Email(normalized);
  }

  public get value(): string {
    return this.props.value;
  }
}
