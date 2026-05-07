import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User, LoginCredentials, RegisterData, AuthResponse } from '../interfaces';

/**
 * Authentication Service
 * Handles user login, register, logout and token management
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // API base URL
  private readonly apiUrl = 'http://localhost:3000/api/auth';

  // Signals for reactive state management
  currentUser = signal<User | null>(null);
  isLoggedIn = signal<boolean>(false);

  constructor(private http: HttpClient) {
    // Check if user is already logged in on service init
    this.checkAuthStatus();
  }

  /**
   * Check authentication status from localStorage
   */
  private checkAuthStatus(): void {
    const token = localStorage.getItem('access_token');
    const user = localStorage.getItem('loggedInUser');

    if (token && user) {
      this.currentUser.set(JSON.parse(user));
      this.isLoggedIn.set(true);
    }
  }

  /**
   * Register a new user
   * @param data - Registration data
   */
  register(data: RegisterData): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/register`, data);
  }

  /**
   * Login user and store token
   * @param credentials - Login credentials (email, password)
   */
  login(credentials: LoginCredentials): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: AuthResponse) => {
        // Store token and user info in localStorage
        localStorage.setItem('access_token', response.access_token);
        localStorage.setItem('loggedInUser', JSON.stringify(response.user));

        // Update signals
        this.currentUser.set(response.user);
        this.isLoggedIn.set(true);
      })
    );
  }

  /**
   * Logout user and clear storage
   */
  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('loggedInUser');
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
  }

  /**
   * Get authentication token
   */
  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  /**
   * Get HTTP headers with authorization token
   */
  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  /**
   * Get logged in user from localStorage
   */
  getLoggedInUser(): User | null {
    const user = localStorage.getItem('loggedInUser');
    return user ? JSON.parse(user) : null;
  }
}
