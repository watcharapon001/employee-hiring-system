import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../services/payment.service';

@Component({
    selector: 'app-invoice-history',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './invoice-history.html',
    styleUrl: './invoice-history.css'
})
export class InvoiceHistoryComponent {
    paymentService = inject(PaymentService);
    invoices = this.paymentService.invoiceHistory;
}
