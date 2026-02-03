import { Component, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
import { EmployeeCardComponent } from '../employee-card/employee-card';
import { HireSummaryModalComponent } from '../hire-summary-modal/hire-summary-modal';
import { FilterSidebarComponent, FilterState } from '../filter-sidebar/filter-sidebar';
import { EmployeeDetailModalComponent } from '../employee-detail-modal/employee-detail-modal';
import { ComparisonFloatingBarComponent } from '../comparison-floating-bar/comparison-floating-bar';
import { ComparisonModalComponent } from '../comparison-modal/comparison-modal';
import { ContractModalComponent } from '../contract-modal/contract-modal';
import { PaymentProcessComponent } from '../payment-process/payment-process';
import { MOCK_EMPLOYEES } from '../../models/mock-data';
import { ComparisonService } from '../../services/comparison.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, EmployeeCardComponent, HireSummaryModalComponent, FilterSidebarComponent, EmployeeDetailModalComponent, ComparisonFloatingBarComponent, ComparisonModalComponent, ContractModalComponent, PaymentProcessComponent],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeListComponent {
  private employeeService = inject(EmployeeService);
  private bookingService = inject(BookingService);

  // Source of truth for ALL employees
  employees = signal<Employee[]>([]);

  // Filter State
  currentFilters = signal<FilterState>({
    text: '',
    maxPrice: Infinity,
    skills: new Set()
  });

  // Derived Data
  filteredEmployees = computed(() => {
    const all = this.employees();
    const filters = this.currentFilters();
    const searchText = filters.text.toLowerCase();

    return all.filter(emp => {
      // 1. Text Search (Name or Position)
      const matchesText = !filters.text ||
        emp.firstName.toLowerCase().includes(searchText) ||
        emp.lastName.toLowerCase().includes(searchText) ||
        emp.position.toLowerCase().includes(searchText);

      // 2. Price Filter
      const matchesPrice = emp.rate <= filters.maxPrice;

      // 3. Skills Filter (Inclusive OR - show if has ANY of selected skills)
      // If no skills selected, match all.
      // If skills selected, employee must have at least one of them.
      let matchesSkills = true;
      if (filters.skills.size > 0) {
        if (!emp.skills || emp.skills.length === 0) {
          matchesSkills = false;
        } else {
          matchesSkills = emp.skills.some(skill => filters.skills.has(skill));
        }
      }

      return matchesText && matchesPrice && matchesSkills;
    });
  });

  availableSkills = computed(() => {
    const skills = new Set<string>();
    this.employees().forEach(emp => {
      emp.skills?.forEach(s => skills.add(s));
    });
    return Array.from(skills).sort();
  });

  maxRate = computed(() => {
    if (this.employees().length === 0) return 2000;
    return Math.max(...this.employees().map(e => e.rate));
  });

  selectedEmployees = signal<Set<string>>(new Set());

  totalCost = computed(() => {
    const selectedIds = this.selectedEmployees();
    const allEmployees = this.employees();
    return allEmployees
      .filter(e => selectedIds.has(e.id!))
      .reduce((sum, e) => sum + e.rate, 0);
  });

  selectedCount = computed(() => this.selectedEmployees().size);

  isModalOpen = signal(false);

  selectedEmployeeList = computed(() => {
    const selectedIds = this.selectedEmployees();
    return this.employees().filter(e => selectedIds.has(e.id!));
  });

  // Detailed Modal State
  selectedEmployeeForView = signal<Employee | null>(null);

  constructor() {
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        // If data is empty, it just shows empty list.
        // This helps debug why data isn't showing up (maybe it's loading).
        this.employees.set(data);
      },
      error: (err) => {
        console.error('Failed to fetch employees:', err);
        // On error, we might want to show error message instead of silently failing
      }
    });

    // Load persisted selection
    const savedSelection = localStorage.getItem('selectedEmployees');
    if (savedSelection) {
      this.selectedEmployees.set(new Set(JSON.parse(savedSelection)));
    }
  }

  onFilterChange(filters: FilterState) {
    this.currentFilters.set(filters);
  }

  toggleSelection(employee: Employee) {
    this.selectedEmployees.update(set => {
      const newSet = new Set(set);
      if (newSet.has(employee.id!)) {
        newSet.delete(employee.id!);
      } else {
        newSet.add(employee.id!);
      }
      // Persistence
      localStorage.setItem('selectedEmployees', JSON.stringify(Array.from(newSet)));
      return newSet;
    });
  }

  isSelected(employee: Employee): boolean {
    return this.selectedEmployees().has(employee.id!);
  }

  openModal() {
    if (this.selectedCount() > 0) {
      this.isModalOpen.set(true);
    }
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  // Contract State
  isContractModalOpen = signal(false);
  pendingContractData = signal<{ startDate: string, endDate: string, totalCost: number } | null>(null);

  onContractSigned() {
    // Contract is the FINAL step now
    alert(`Contract Signed!
    \nHiring process complete.
    \nEmployees: ${this.selectedCount()}
    \nTotal Paid: $${this.pendingContractData()?.totalCost}`);

    this.closeContractModal();
    this.selectedEmployees.set(new Set()); // Clear selection
    this.pendingContractData.set(null);
  }

  // Payment State
  isPaymentProcessing = signal(false);

  onPaymentSuccess() {
    this.isPaymentProcessing.set(false);

    // Create Booking Records
    const contractData = this.pendingContractData();
    if (contractData) {
      this.selectedEmployeeList().forEach(emp => {
        this.bookingService.addBooking({
          id: 'B-' + Date.now() + Math.floor(Math.random() * 1000),
          employeeId: emp.id!,
          clientName: 'Client User', // Should get from AuthService in real app
          date: new Date(),
          amount: emp.rate * this.calculateDays(contractData.startDate, contractData.endDate),
          startDate: contractData.startDate,
          endDate: contractData.endDate
        });
      });
    }

    // Open Contract Modal after payment
    this.isContractModalOpen.set(true);
  }

  private calculateDays(start: string, end: string): number {
    const s = new Date(start);
    const e = new Date(end);
    const time = e.getTime() - s.getTime();
    return Math.ceil(time / (1000 * 3600 * 24)) + 1; // Inclusive
  }

  closePayment() {
    this.isPaymentProcessing.set(false);
  }

  confirmHire(data: { startDate: string, endDate: string, totalCost: number }) {
    this.pendingContractData.set(data);
    this.closeModal(); // Close summary modal
    // START with Payment
    this.isPaymentProcessing.set(true);
  }

  closeContractModal() {
    this.isContractModalOpen.set(false);
    // If they close contract without signing, maybe keep data?
    // For now, if they cancel signing, they might need to restart or resume.
    // Let's assume closing cancels the flow but since they paid, it's awkward.
    // Ideally we shouldn't let them close without signing easily, or save "Paid" state.
    // For this MVP, we'll just close.
    if (!this.pendingContractData()) {
      return;
    }
  }

  openDetailModal(employee: Employee) {
    this.selectedEmployeeForView.set(employee);
  }

  closeDetailModal() {
    this.selectedEmployeeForView.set(null);
  }

  hireFromDetail() {
    const emp = this.selectedEmployeeForView();
    if (emp) {
      if (!this.isSelected(emp)) {
        this.toggleSelection(emp);
      }
      this.closeDetailModal();
    }
  }

  // Comparison Logic
  comparisonService = inject(ComparisonService);
  isComparisonModalOpen = signal(false);

  comparisonCandidates = computed(() => {
    const ids = this.comparisonService.compareList();
    return this.employees().filter(e => ids.has(e.id!));
  });

  openComparisonModal() {
    this.isComparisonModalOpen.set(true);
  }

  closeComparisonModal() {
    this.isComparisonModalOpen.set(false);
  }

  hireFromComparison(employee: Employee) {
    if (!this.isSelected(employee)) {
      this.toggleSelection(employee);
    }
    this.closeComparisonModal();
    // Optionally open hire modal immediately? 
    // For now just select them.
  }
}
