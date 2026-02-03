import { Component, inject, Output, EventEmitter, signal, computed, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComparisonService } from '../../services/comparison.service';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
    selector: 'app-comparison-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './comparison-modal.html',
    styleUrl: './comparison-modal.css'
})
export class ComparisonModalComponent {
    comparisonService = inject(ComparisonService);
    employeeService = inject(EmployeeService);

    @Output() close = new EventEmitter<void>();
    @Output() hireCandidate = new EventEmitter<Employee>();

    // Input for the candidates to compare
    @Input({ required: true }) candidates: Employee[] = [];

    ngOnInit() {
        // When modal opens, we should load the candidates based on IDs in ComparisonService
        // Since we don't have a synchronous "getById" in the service easily without refactoring,
        // I will modify `EmployeeListComponent` to pass the `candidates` input to this modal.
    }

    remove(id: string) {
        this.comparisonService.toggle(id);
        if (this.comparisonService.count() === 0) {
            this.close.emit();
        }
    }

    onHire(employee: Employee) {
        this.hireCandidate.emit(employee);
    }
}
