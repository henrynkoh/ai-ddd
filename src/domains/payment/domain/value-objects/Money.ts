import { ValueObject } from "@/shared/kernel/ValueObject";

type MoneyProps = {
  amount: number;
  currency: "KRW" | "USD";
};

export class Money extends ValueObject<MoneyProps> {
  private constructor(amount: number, currency: "KRW" | "USD") {
    super({ amount, currency });
  }

  public static create(amount: number, currency: "KRW" | "USD" = "KRW"): Money {
    if (amount <= 0) throw new Error("Amount must be greater than zero");
    return new Money(amount, currency);
  }

  public get amount(): number {
    return this.props.amount;
  }

  public get currency(): "KRW" | "USD" {
    return this.props.currency;
  }
}
