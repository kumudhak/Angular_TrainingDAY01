import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

/**
 * Register Successful Component
 * Shown after successful registration
 */
@Component({
  selector: 'app-register-successfull',
  imports: [CommonModule, RouterLink],
  templateUrl: './register-successfull.html',
  styleUrl: './register-successfull.scss',
})
export class RegisterSuccessfull implements OnInit {
  // Countdown timer for auto-redirect
  countdown = 5;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Start countdown for auto-redirect to login
    const interval = setInterval(() => {
      this.countdown--;
      if (this.countdown === 0) {
        clearInterval(interval);
        this.router.navigate(['/login']);
      }
    }, 1000);
  }
}
