import { v4 as uuidv4 } from "uuid";
import { PaymentDto } from "../dtos/PaymentDto";
import { Payment } from "../../domain/entities/Payment";
import { PaymentRepository } from "../../infrastructure/repositories/PaymentRepository";

export class PaymentService {
  constructor(private readonly paymentRepository: PaymentRepository) {}

  public async createPayment(input: {
    orderId: string;
    amount: number;
    currency?: "KRW" | "USD";
  }): Promise<PaymentDto> {
    const payment = Payment.create({
      id: uuidv4(),
      orderId: input.orderId,
      amount: input.amount,
      currency: input.currency,
    });

    await this.paymentRepository.save(payment);
    return this.toDto(payment);
  }

  public async requestRefund(input: {
    paymentId: string;
    reason: string;
  }): Promise<PaymentDto> {
    void input.reason;

    const payment = await this.paymentRepository.findById(input.paymentId);
    if (!payment) throw new Error("Payment not found");

    payment.requestRefund();
    await this.paymentRepository.save(payment);
    return this.toDto(payment);
  }

  private toDto(payment: Payment): PaymentDto {
    return {
      id: payment.id,
      orderId: payment.orderId,
      amount: payment.amount.amount,
      currency: payment.amount.currency,
      status: payment.status.value,
      createdAt: payment.createdAt.toISOString(),
    };
  }
}
