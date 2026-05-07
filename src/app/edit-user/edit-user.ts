import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from '../services/user.service';
import { User } from '../interfaces';

/**
 * Edit User Component
 * Form to edit user details with reactive forms
 */
@Component({
  selector: 'app-edit-user',
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './edit-user.html',
  styleUrl: './edit-user.scss',
})
export class EditUser implements OnInit {
  // Edit form group
  editForm!: FormGroup;

  // Signals for state management
  user = signal<User | null>(null);
  isLoading = signal<boolean>(true);
  isSaving = signal<boolean>(false);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');

  // User ID from route
  userId!: number;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Get user ID from route params
    this.route.params.subscribe(params => {
      this.userId = +params['id'];
      this.loadUser();
    });

    this.initForm();
  }

  /**
   * Initialize the edit form
   */
  private initForm(): void {
    this.editForm = this.fb.group({
      fullname: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]] // Optional - only if changing
    });
  }

  /**
   * Load user data from API
   */
  private loadUser(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.userService.getUserById(this.userId).subscribe({
      next: (user) => {
        this.user.set(user);
        // Populate form with user data
        this.editForm.patchValue({
          fullname: user.fullname,
          email: user.email
        });
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Failed to load user:', error);
        this.errorMessage.set('User not found');
        this.isLoading.set(false);
      }
    });
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.editForm.invalid) {
      Object.keys(this.editForm.controls).forEach(key => {
        this.editForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSaving.set(true);

    // Build update data (only include password if provided)
    const updateData: Partial<User> = {
      fullname: this.editForm.value.fullname,
      email: this.editForm.value.email
    };

    if (this.editForm.value.password) {
      updateData.password = this.editForm.value.password;
    }

    this.userService.updateUser(this.userId, updateData).subscribe({
      next: (updatedUser) => {
        this.successMessage.set('User updated successfully!');
        this.isSaving.set(false);
        // Navigate back to users list after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/users']);
        }, 2000);
      },
      error: (error) => {
        console.error('Failed to update user:', error);
        this.errorMessage.set(error.error?.detail || 'Failed to update user');
        this.isSaving.set(false);
      }
    });
  }

  /**
   * Check if a form field has error
   */
  hasError(fieldName: string, errorType: string): boolean {
    const field = this.editForm.get(fieldName);
    return field ? field.hasError(errorType) && field.touched : false;
  }

  /**
   * Cancel and go back
   */
  cancel(): void {
    this.router.navigate(['/users']);
  }
}
