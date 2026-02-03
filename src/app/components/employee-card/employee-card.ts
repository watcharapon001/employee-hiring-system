import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee.model';
import { ComparisonService } from '../../services/comparison.service';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-card.html',
  styleUrl: './employee-card.css' // Optional if using Tailwind mainly
})
export class EmployeeCardComponent {
  @Input({ required: true }) employee!: Employee;
  @Input() isSelected = false;
  @Output() toggleSelection = new EventEmitter<Employee>();
  @Output() viewProfile = new EventEmitter<Employee>();

  private comparisonService = inject(ComparisonService);

  get isInCompareList(): boolean {
    return this.comparisonService.isInList(this.employee.id!);
  }

  onToggleCompare(event: Event) {
    event.stopPropagation();
    const result = this.comparisonService.toggle(this.employee.id!);
    if (!result) {
      alert('You can only compare up to ' + this.comparisonService.MAX_COMPARE + ' candidates.');
    }
  }

  onToggle() {
    this.toggleSelection.emit(this.employee);
  }

  onViewProfile(event?: Event) {
    if (event) event.stopPropagation();
    this.viewProfile.emit(this.employee);
  }

  showSkills = false;

  toggleSkills(event: Event) {
    event.stopPropagation();
    this.showSkills = !this.showSkills;
  }
}
