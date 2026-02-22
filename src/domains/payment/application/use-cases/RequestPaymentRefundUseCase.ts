import { PaymentDto } from "../dtos/PaymentDto";
import { PaymentService } from "../services/PaymentService";

export class RequestPaymentRefundUseCase {
  constructor(private readonly paymentService: PaymentService) {}

  public async execute(input: {
    paymentId: string;
    reason: string;
  }): Promise<PaymentDto> {
    return this.paymentService.requestRefund(input);
  }
}
