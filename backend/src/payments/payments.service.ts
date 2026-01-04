import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentsService {
  async processPayment(orderId: string, amount: number): Promise<any> {
    return {
      orderId,
      amount,
      status: 'success',
      message: 'Payment processed successfully',
    };
  }
}
