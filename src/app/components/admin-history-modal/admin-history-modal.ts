import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking.service';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-admin-history-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin-history-modal.html',
    styleUrl: './admin-history-modal.css'
})
export class AdminHistoryModalComponent {
    @Input({ required: true }) employee!: Employee;
    @Output() close = new EventEmitter<void>();

    bookingService = inject(BookingService);

    // We need to use a getter or a signal for the bookings dependent on the input
    get bookings() {
        return this.bookingService.getBookingsByEmployeeId(this.employee.id!)();
    }
}
