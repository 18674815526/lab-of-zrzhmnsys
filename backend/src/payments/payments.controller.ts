import { Controller, Post, Body } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('process')
  processPayment(@Body() paymentData: { orderId: string; amount: number }) {
    return this.paymentsService.processPayment(
      paymentData.orderId,
      paymentData.amount,
    );
  }
}
