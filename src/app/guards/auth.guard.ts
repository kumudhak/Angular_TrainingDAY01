import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Auth Guard - Protects routes that require authentication
 * Redirects to login page if user is not logged in
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is logged in
  if (authService.isLoggedIn()) {
    return true;
  }

  // Redirect to login page if not authenticated
  router.navigate(['/login']);
  return false;
};

/**
 * Guest Guard - Protects routes only for non-authenticated users
 * Redirects to dashboard if user is already logged in
 */
export const guestGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is NOT logged in
  if (!authService.isLoggedIn()) {
    return true;
  }

  // Redirect to dashboard if already authenticated
  router.navigate(['/login-successful']);
  return false;
};
