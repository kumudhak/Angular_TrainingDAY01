import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { User } from '../interfaces';

/**
 * Login Successful Component (Dashboard)
 * Main dashboard page shown after successful login
 */
@Component({
  selector: 'app-login-successfull',
  imports: [CommonModule, RouterLink],
  templateUrl: './login-successfull.html',
  styleUrl: './login-successfull.scss',
})
export class LoginSuccessfull implements OnInit {
  // Signal for current user
  currentUser = signal<User | null>(null);

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Get logged in user
    this.currentUser.set(this.authService.getLoggedInUser());
  }
}
