import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

/**
 * Welcome Component
 * Landing page with navigation to login/register
 */
@Component({
  selector: 'app-welcome',
  imports: [CommonModule, RouterLink],
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss',
})
export class Welcome implements OnInit {
  // Current year for footer
  currentYear = new Date().getFullYear();

  ngOnInit(): void {
    console.log('Welcome component initialized');
  }
}
