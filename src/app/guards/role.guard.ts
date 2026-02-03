import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService, UserRole } from '../services/auth.service';

export const roleGuard = (expectedRole: UserRole): CanActivateFn => {
    return (route, state) => {
        const authService = inject(AuthService);
        const router = inject(Router);
        const currentUser = authService.currentUser();

        if (!currentUser) {
            return router.createUrlTree(['/login']);
        }

        if (currentUser.role === expectedRole) {
            return true;
        }

        // Redirect to home if unauthorized for specific page
        // or maybe show a "Not Authorized" page
        return router.createUrlTree(['/']);
    };
};
