import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class LoginComponent {
    authService = inject(AuthService);
    router = inject(Router);

    username = '';
    password = '';
    errorMessage = '';

    onSubmit() {
        if (this.authService.login(this.username, this.password)) {
            // Redirect based on role
            if (this.authService.isAdmin()) {
                this.router.navigate(['/admin']);
            } else if (this.authService.isClient()) {
                this.router.navigate(['/']); // Client goes to home
            } else {
                // Employee login is disabled
                this.authService.logout();
                this.errorMessage = 'Employee access is currently disabled.';
            }
        } else {
            this.errorMessage = 'Invalid credentials. Please try again.';
        }
    }
}
