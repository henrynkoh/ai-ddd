import { Entity } from "@/shared/kernel/Entity";
import { Money } from "../value-objects/Money";
import { PaymentStatus } from "../value-objects/PaymentStatus";

export class Payment extends Entity<string> {
  private constructor(
    id: string,
    public readonly orderId: string,
    public readonly amount: Money,
    public status: PaymentStatus,
    public readonly createdAt: Date,
  ) {
    super(id);
  }

  public static create(params: {
    id: string;
    orderId: string;
    amount: number;
    currency?: "KRW" | "USD";
  }): Payment {
    return new Payment(
      params.id,
      params.orderId,
      Money.create(params.amount, params.currency ?? "KRW"),
      PaymentStatus.pending(),
      new Date(),
    );
  }

  public confirm(): void {
    if (this.status.value !== "PENDING") {
      throw new Error("Only pending payments can be confirmed");
    }
    this.status = PaymentStatus.confirmed();
  }

  public requestRefund(): void {
    if (this.status.value !== "CONFIRMED") {
      throw new Error("Only confirmed payments can be refunded");
    }
    this.status = PaymentStatus.refunded();
  }
}
