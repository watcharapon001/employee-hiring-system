import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InvoiceHistoryComponent } from '../invoice-history/invoice-history';

@Component({
    selector: 'app-client-dashboard',
    standalone: true,
    imports: [CommonModule, InvoiceHistoryComponent],
    templateUrl: './client-dashboard.html',
    styleUrl: './client-dashboard.css'
})
export class ClientDashboardComponent {
    // In a real app, we'd also fetch active contracts/hires here.
    // For now, invoice history serves as the record of hires.
}
