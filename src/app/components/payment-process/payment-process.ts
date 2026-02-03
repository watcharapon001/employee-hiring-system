import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../../services/payment.service';

@Component({
    selector: 'app-payment-process',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './payment-process.html',
    styleUrl: './payment-process.css'
})
export class PaymentProcessComponent {
    @Input({ required: true }) amount = 0;
    @Input({ required: true }) description = '';
    @Output() close = new EventEmitter<void>();
    @Output() paymentSuccess = new EventEmitter<void>();

    paymentService = inject(PaymentService);

    isProcessing = signal(false);
    error = signal<string | null>(null);

    process() {
        this.isProcessing.set(true);
        this.error.set(null);

        // Simulate checking for payment status
        this.paymentService.processPayment(this.amount, this.description).subscribe({
            next: () => {
                this.isProcessing.set(false);
                this.paymentSuccess.emit();
            },
            error: () => {
                this.isProcessing.set(false);
                this.error.set('Payment verification failed. Please try scanning again.');
            }
        });
    }
}
