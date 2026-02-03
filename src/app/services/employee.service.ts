import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, addDoc, doc, updateDoc, deleteDoc, onSnapshot } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
    providedIn: 'root'
})
export class EmployeeService {
    private firestore = inject(Firestore);
    private employeesCollection = collection(this.firestore, 'employees');

    getEmployees(): Observable<Employee[]> {
        return new Observable(observer => {
            const colRef = collection(this.firestore, 'employees');
            const unsubscribe = onSnapshot(colRef,
                (snapshot) => {
                    const employees = snapshot.docs.map(doc => {
                        const data = doc.data() as Employee;
                        return { ...data, id: doc.id };
                    });
                    observer.next(employees);
                },
                (error) => {
                    observer.error(error);
                }
            );
            return () => unsubscribe();
        });
    }

    addEmployee(employee: Employee): Promise<any> {
        return addDoc(this.employeesCollection, employee);
    }

    updateEmployee(id: string, data: Partial<Employee>): Promise<void> {
        const docRef = doc(this.firestore, 'employees/' + id);
        return updateDoc(docRef, data);
    }

    deleteEmployee(id: string): Promise<void> {
        const docRef = doc(this.firestore, 'employees/' + id);
        return deleteDoc(docRef);
    }
}
