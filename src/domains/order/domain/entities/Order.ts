import { Entity } from "@/shared/kernel/Entity";

export class Order extends Entity<string> {
  private constructor(
    id: string,
    public readonly userId: string,
    public readonly totalAmount: number,
  ) {
    super(id);
  }

  public static create(params: {
    id: string;
    userId: string;
    totalAmount: number;
  }): Order {
    if (params.totalAmount <= 0) {
      throw new Error("Order total must be greater than zero");
    }

    return new Order(params.id, params.userId, params.totalAmount);
  }
}
