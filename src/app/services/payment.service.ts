import { Injectable, signal, computed } from '@angular/core';
import { delay, of, tap } from 'rxjs';

export interface Invoice {
    id: string;
    date: Date;
    amount: number;
    status: 'PENDING' | 'PAID' | 'FAILED';
    description: string;
}

@Injectable({
    providedIn: 'root'
})
export class PaymentService {
    private invoices = signal<Invoice[]>([]);

    readonly invoiceHistory = computed(() => this.invoices());

    constructor() {
        // Load from local storage
        const saved = localStorage.getItem('invoices');
        if (saved) {
            const parsed = JSON.parse(saved);
            // Restore Date objects
            this.invoices.set(parsed.map((i: any) => ({ ...i, date: new Date(i.date) })));
        }
    }

    processPayment(amount: number, description: string) {
        // Simulate API delay
        return of(true).pipe(
            delay(2000), // 2 seconds
            tap(() => {
                this.addInvoice({
                    id: 'INV-' + Math.floor(Math.random() * 100000),
                    date: new Date(),
                    amount,
                    status: 'PAID',
                    description
                });
            })
        );
    }

    private addInvoice(invoice: Invoice) {
        this.invoices.update(list => [invoice, ...list]);
        localStorage.setItem('invoices', JSON.stringify(this.invoices()));
    }
}
