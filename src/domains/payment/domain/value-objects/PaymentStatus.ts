import { ValueObject } from "@/shared/kernel/ValueObject";

type PaymentStatusValue = "PENDING" | "CONFIRMED" | "REFUNDED";
type PaymentStatusProps = { value: PaymentStatusValue };

export class PaymentStatus extends ValueObject<PaymentStatusProps> {
  private constructor(value: PaymentStatusValue) {
    super({ value });
  }

  public static pending(): PaymentStatus {
    return new PaymentStatus("PENDING");
  }

  public static confirmed(): PaymentStatus {
    return new PaymentStatus("CONFIRMED");
  }

  public static refunded(): PaymentStatus {
    return new PaymentStatus("REFUNDED");
  }

  public get value(): PaymentStatusValue {
    return this.props.value;
  }
}
