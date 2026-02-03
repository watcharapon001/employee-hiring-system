import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

export type UserRole = 'ADMIN' | 'CLIENT' | 'EMPLOYEE';

export interface User {
    username: string;
    role: UserRole;
    employeeId?: string; // Link to specific employee for dashboard data
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    // Mock current user state
    currentUser = signal<User | null>(null);

    isLoggedIn = computed(() => !!this.currentUser());
    isAdmin = computed(() => this.currentUser()?.role === 'ADMIN');
    isClient = computed(() => this.currentUser()?.role === 'CLIENT');
    isEmployee = computed(() => this.currentUser()?.role === 'EMPLOYEE');

    constructor(private router: Router) {
        // Check localStorage for persisted session (optional mock behavior)
        const savedUser = localStorage.getItem('mock_user');
        if (savedUser) {
            this.currentUser.set(JSON.parse(savedUser));
        }
    }

    login(username: string, password: string): boolean {
        if (username === 'admin' && password === 'admin123') {
            this.setUser({ username, role: 'ADMIN' });
            return true;
        }

        if (username === 'client' && password === 'client123') {
            this.setUser({ username, role: 'CLIENT' });
            return true;
        }

        if (username === 'employee' && password === 'employee123') {
            // Mock linking to the first employee in our mock data for demo purposes
            this.setUser({ username, role: 'EMPLOYEE', employeeId: '1' });
            return true;
        }

        return false;
    }

    logout() {
        this.currentUser.set(null);
        localStorage.removeItem('mock_user');
        this.router.navigate(['/login']);
    }

    private setUser(user: User) {
        this.currentUser.set(user);
        localStorage.setItem('mock_user', JSON.stringify(user));
    }
}
