import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { EmployeeService } from '../../services/employee.service';
import { MOCK_EMPLOYEES } from '../../models/mock-data';

interface Booking {
    id: string;
    clientName: string;
    startDate: string;
    endDate: string;
    status: 'UPCOMING' | 'COMPLETED' | 'CANCELLED';
    earnings: number;
}

@Component({
    selector: 'app-employee-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './employee-dashboard.html',
    styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboardComponent {
    authService = inject(AuthService);
    employeeService = inject(EmployeeService);

    // Mock initial state
    isAvailable = signal(true);

    // Mock bookings for demonstration
    bookings = signal<Booking[]>([
        {
            id: 'b1',
            clientName: 'TechCorp Inc.',
            startDate: '2023-11-15',
            endDate: '2023-11-20',
            status: 'COMPLETED',
            earnings: 2500
        },
        {
            id: 'b2',
            clientName: 'Startup Studio',
            startDate: '2023-12-01',
            endDate: '2023-12-15',
            status: 'UPCOMING',
            earnings: 7500
        }
    ]);

    totalEarnings = computed(() => {
        return this.bookings().reduce((sum, b) => sum + b.earnings, 0);
    });

    upcomingBookings = computed(() => {
        return this.bookings().filter(b => b.status === 'UPCOMING');
    });

    pastBookings = computed(() => {
        return this.bookings().filter(b => b.status === 'COMPLETED');
    });

    toggleAvailability() {
        this.isAvailable.update(v => !v);
    }
}
