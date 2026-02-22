import { DomainEvent } from "@/shared/kernel/DomainEvent";

export class PaymentRefundRequestedEvent implements DomainEvent {
  public readonly eventName = "payment.refund.requested";
  public readonly occurredAt = new Date();

  constructor(
    public readonly paymentId: string,
    public readonly reason: string,
  ) {}
}
