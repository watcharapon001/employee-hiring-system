import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee } from '../models/employee.model';
import { MOCK_EMPLOYEES } from '../models/mock-data';
import { EmployeeService } from './employee.service';

@Injectable({
    providedIn: 'root'
})
export class MockEmployeeService implements Partial<EmployeeService> {

    getEmployees(): Observable<Employee[]> {
        return of(MOCK_EMPLOYEES);
    }

    addEmployee(employee: Employee): Promise<any> {
        console.log('Mock addEmployee:', employee);
        return Promise.resolve({ id: 'mock-id-' + Date.now() });
    }

    updateEmployee(id: string, data: Partial<Employee>): Promise<void> {
        console.log('Mock updateEmployee:', id, data);
        return Promise.resolve();
    }

    deleteEmployee(id: string): Promise<void> {
        console.log('Mock deleteEmployee:', id);
        return Promise.resolve();
    }
}
