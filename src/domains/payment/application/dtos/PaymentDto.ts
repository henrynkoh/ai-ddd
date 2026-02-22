export type PaymentDto = {
  id: string;
  orderId: string;
  amount: number;
  currency: "KRW" | "USD";
  status: "PENDING" | "CONFIRMED" | "REFUNDED";
  createdAt: string;
};
