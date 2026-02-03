import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { MOCK_EMPLOYEES } from '../../models/mock-data';
import { catchError, of } from 'rxjs';
import { Employee } from '../../models/employee.model';

import { AdminHistoryModalComponent } from '../admin-history-modal/admin-history-modal';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, AdminHistoryModalComponent],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboardComponent {
  private employeeService = inject(EmployeeService);
  errorMessage = signal<string | null>(null);

  employees$ = this.employeeService.getEmployees().pipe(
    catchError(err => {
      console.error('Error fetching employees:', err);
      this.errorMessage.set(err.message || 'Failed to load data. See console for details.');
      return of([]);
    })
  );

  firstName = signal('');
  lastName = signal('');
  position = signal('');
  rate = signal(0);
  imageUrl = signal('');
  skills = signal('');

  editingId: string | null = null;


  async onSubmit() {
    const employee: Employee = {
      firstName: this.firstName(),
      lastName: this.lastName(),
      position: this.position(),
      rate: this.rate(),
      imageUrl: this.imageUrl() || 'https://api.dicebear.com/9.x/avataaars/svg?seed=' + this.firstName(),
      isAvailable: true,
      skills: this.skills() ? this.skills().split(',').map(s => s.trim()).filter(s => s.length > 0) : []
    };

    try {
      if (this.editingId) {
        await this.employeeService.updateEmployee(this.editingId, employee);
      } else {
        await this.employeeService.addEmployee(employee);
      }
      this.resetForm();
    } catch (error) {
      console.error('Error saving employee:', error);
      alert('Failed to save employee. Check Firebase configuration.');
    }
  }

  edit(employee: Employee) {
    this.editingId = employee.id!;
    this.firstName.set(employee.firstName);
    this.lastName.set(employee.lastName);
    this.position.set(employee.position);
    this.rate.set(employee.rate);
    this.imageUrl.set(employee.imageUrl);
    this.skills.set(employee.skills ? employee.skills.join(', ') : '');
  }

  async delete(id: string) {
    if (confirm('Are you sure?')) {
      try {
        await this.employeeService.deleteEmployee(id);
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  }

  async seedData() {
    if (confirm('This will add example employees to your database. Continue?')) {
      try {
        for (const emp of MOCK_EMPLOYEES) {
          // Remove ID to let Firestore generate one
          const { id, ...data } = emp;
          await this.employeeService.addEmployee(data as Employee);
        }
        alert('Data seeded successfully!');
      } catch (error) {
        console.error('Error seeding data:', error);
        alert('Failed to seed data. Check console for details.');
      }
    }
  }

  resetForm() {
    this.firstName.set('');
    this.lastName.set('');
    this.position.set('');
    this.rate.set(0);
    this.imageUrl.set('');
    this.skills.set('');
    this.editingId = null;
  }

  // History Modal
  historyEmployee = signal<Employee | null>(null);

  viewHistory(employee: Employee) {
    this.historyEmployee.set(employee);
  }

  closeHistory() {
    this.historyEmployee.set(null);
  }
}
