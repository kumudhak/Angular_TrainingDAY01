import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';
import { User } from '../interfaces';

/**
 * Users List Component
 * Displays all users with edit/delete functionality
 */
@Component({
  selector: 'app-users-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList implements OnInit {
  // Signals for state management
  users = signal<User[]>([]);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');
  currentUserId = signal<number | null>(null);

  constructor(
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Get current user ID
    const currentUser = this.authService.getLoggedInUser();
    if (currentUser) {
      this.currentUserId.set(currentUser.id || null);
    }

    // Load users
    this.loadUsers();
  }

  /**
   * Load all users from API
   */
  loadUsers(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Failed to load users:', error);
        this.errorMessage.set('Failed to load users. Please try again.');
        this.isLoading.set(false);
      }
    });
  }

  /**
   * Delete a user
   * Cannot delete the currently logged in user
   */
  deleteUser(user: User): void {
    // Check if trying to delete self
    if (user.id === this.currentUserId()) {
      this.errorMessage.set('You cannot delete your own account while logged in!');
      return;
    }

    // Confirm deletion
    if (!confirm(`Are you sure you want to delete ${user.fullname}?`)) {
      return;
    }

    this.userService.deleteUser(user.id!).subscribe({
      next: () => {
        this.successMessage.set(`User ${user.fullname} deleted successfully!`);
        // Remove user from list
        this.users.update(users => users.filter(u => u.id !== user.id));
        // Clear success message after 3 seconds
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (error) => {
        console.error('Failed to delete user:', error);
        this.errorMessage.set(error.error?.detail || 'Failed to delete user.');
      }
    });
  }

  /**
   * Check if user is the current logged in user
   */
  isCurrentUser(userId: number | undefined): boolean {
    return userId === this.currentUserId();
  }
}
