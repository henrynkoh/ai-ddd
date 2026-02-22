import { DomainEvent } from "@/shared/kernel/DomainEvent";

export class UserRegisteredEvent implements DomainEvent {
  public readonly eventName = "user.registered";
  public readonly occurredAt = new Date();

  constructor(public readonly userId: string) {}
}
