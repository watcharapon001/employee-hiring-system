import { Injectable, signal, computed } from '@angular/core';

export interface Booking {
    id: string;
    employeeId: string;
    clientName: string; // For now just "Client" or mock name
    date: Date;
    amount: number;
    startDate: string;
    endDate: string;
}

@Injectable({
    providedIn: 'root'
})
export class BookingService {
    private bookings = signal<Booking[]>([]);

    constructor() {
        // Load from local storage
        const saved = localStorage.getItem('bookings');
        if (saved) {
            const parsed = JSON.parse(saved);
            this.bookings.set(parsed.map((b: any) => ({ ...b, date: new Date(b.date) })));
        }
    }

    addBooking(booking: Booking) {
        this.bookings.update(list => [booking, ...list]);
        this.save();
    }

    getBookingsByEmployeeId(employeeId: string) {
        return computed(() => this.bookings().filter(b => b.employeeId === employeeId));
    }

    private save() {
        localStorage.setItem('bookings', JSON.stringify(this.bookings()));
    }
}
