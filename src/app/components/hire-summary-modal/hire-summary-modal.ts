import { Component, Input, Output, EventEmitter, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-hire-summary-modal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './hire-summary-modal.html',
    styleUrl: './hire-summary-modal.css'
})
export class HireSummaryModalComponent {
    @Input() employees: Employee[] = [];
    // Base daily cost of selected employees
    @Input() dailyCost: number = 0;

    @Output() close = new EventEmitter<void>();
    @Output() confirm = new EventEmitter<{ startDate: string, endDate: string, totalCost: number }>();

    today = new Date().toISOString().split('T')[0];
    startDate = signal<string>(this.today);
    endDate = signal<string>('');

    constructor() {
        // Set default end date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        this.endDate.set(tomorrow.toISOString().split('T')[0]);
    }

    durationDays = computed(() => {
        const start = new Date(this.startDate());
        const end = new Date(this.endDate());

        if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;

        const diffTime = end.getTime() - start.getTime();
        // Calculate days difference (inclusive of start day? usually booking is per night or per day range)
        // Let's assume inclusive range for working days: e.g., Mon-Mon = 1 day work? 
        // Or standard diff: End - Start. If End > Start, diff is at least 1 day.
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return diffDays > 0 ? diffDays : 0;
    });

    totalTripCost = computed(() => {
        return this.dailyCost * this.durationDays();
    });

    isValid = computed(() => {
        return this.durationDays() > 0 && this.employees.length > 0;
    });

    onConfirm() {
        if (this.isValid()) {
            this.confirm.emit({
                startDate: this.startDate(),
                endDate: this.endDate(),
                totalCost: this.totalTripCost()
            });
        }
    }
}
