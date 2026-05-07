import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UploadService } from '../services/upload.service';
import { ShareService } from '../services/share.service';
import { UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';
import { Upload, SharedDocument, User } from '../interfaces';

/**
 * Document List Component
 * Manage document uploads with CRUD operations and sharing
 */
@Component({
  selector: 'app-document-list',
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './document-list.html',
  styleUrl: './document-list.scss',
})
export class DocumentList implements OnInit {
  // Forms
  uploadForm!: FormGroup;
  editForm!: FormGroup;

  // Signals for state management
  uploads = signal<Upload[]>([]);
  sharedDocuments = signal<SharedDocument[]>([]);
  users = signal<User[]>([]);
  isLoading = signal<boolean>(true);
  isUploading = signal<boolean>(false);
  isSaving = signal<boolean>(false);
  isSharing = signal<boolean>(false);
  errorMessage = signal<string>('');
  successMessage = signal<string>('');
  showUploadModal = signal<boolean>(false);
  showEditModal = signal<boolean>(false);
  showShareModal = signal<boolean>(false);
  editingUpload = signal<Upload | null>(null);
  sharingUpload = signal<Upload | null>(null);
  selectedUserId = signal<number | null>(null);

  // Tab selection
  activeTab = signal<'my-documents' | 'shared-resources'>('my-documents');

  // Selected file
  selectedFile: File | null = null;

  // Computed signal to filter out the logged-in user from the list
  availableUsersForSharing = computed(() => {
    const currentUser = this.authService.currentUser();
    const allUsers = this.users();

    if (!currentUser || !currentUser.id) {
      return allUsers;
    }

    return allUsers.filter(user => user.id !== currentUser.id);
  });

  constructor(
    private fb: FormBuilder,
    private uploadService: UploadService,
    private shareService: ShareService,
    private userService: UserService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.initForms();
    this.loadUploads();
    this.loadSharedDocuments();
    this.loadUsers();
  }

  /**
   * Initialize forms
   */
  private initForms(): void {
    this.uploadForm = this.fb.group({
      description: ['']
    });

    this.editForm = this.fb.group({
      original_name: ['', [Validators.required]],
      description: ['']
    });
  }

  /**
   * Load all uploads from API
   */
  loadUploads(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.uploadService.getAllUploads().subscribe({
      next: (uploads) => {
        this.uploads.set(uploads);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Failed to load uploads:', error);
        this.errorMessage.set('Failed to load documents');
        this.isLoading.set(false);
      }
    });
  }

  /**
   * Load documents shared with current user
   */
  loadSharedDocuments(): void {
    this.shareService.getSharedWithMe().subscribe({
      next: (documents) => {
        this.sharedDocuments.set(documents);
      },
      error: (error) => {
        console.error('Failed to load shared documents:', error);
      }
    });
  }

  /**
   * Load all users for sharing dropdown
   */
  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users.set(users);
      },
      error: (error) => {
        console.error('Failed to load users:', error);
      }
    });
  }

  /**
   * Open share modal for a document
   */
  openShareModal(upload: Upload): void {
    this.sharingUpload.set(upload);
    this.selectedUserId.set(null);
    this.showShareModal.set(true);
  }

  /**
   * Close share modal
   */
  closeShareModal(): void {
    this.showShareModal.set(false);
    this.sharingUpload.set(null);
    this.selectedUserId.set(null);
  }

  /**
   * Share document with selected user
   */
  shareDocument(): void {
    const upload = this.sharingUpload();
    const userId = this.selectedUserId();

    if (!upload || !userId) {
      this.errorMessage.set('Please select a user to share with');
      return;
    }

    this.isSharing.set(true);
    this.shareService.shareDocument(upload.id!, userId).subscribe({
      next: () => {
        this.successMessage.set('Document shared successfully!');
        this.closeShareModal();
        this.isSharing.set(false);
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (error) => {
        console.error('Failed to share document:', error);
        this.errorMessage.set(error.error?.detail || 'Failed to share document');
        this.isSharing.set(false);
      }
    });
  }

  /**
   * Handle user selection for sharing
   */
  onUserSelect(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const userId = parseInt(select.value, 10);
    this.selectedUserId.set(isNaN(userId) ? null : userId);
  }

  /**
   * Switch between tabs
   */
  setActiveTab(tab: 'my-documents' | 'shared-resources'): void {
    this.activeTab.set(tab);
  }

  /**
   * Handle file selection
   */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  /**
   * Upload a new file
   */
  uploadFile(): void {
    if (!this.selectedFile) {
      this.errorMessage.set('Please select a file to upload');
      return;
    }

    this.isUploading.set(true);
    this.errorMessage.set('');

    const description = this.uploadForm.value.description || '';

    this.uploadService.uploadFile(this.selectedFile, description).subscribe({
      next: (upload) => {
        this.uploads.update(uploads => [upload, ...uploads]);
        this.successMessage.set('File uploaded successfully!');
        this.closeUploadModal();
        this.isUploading.set(false);
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (error) => {
        console.error('Failed to upload file:', error);
        this.errorMessage.set('Failed to upload file');
        this.isUploading.set(false);
      }
    });
  }

  /**
   * Open edit modal
   */
  openEditModal(upload: Upload): void {
    this.editingUpload.set(upload);
    this.editForm.patchValue({
      original_name: upload.original_name,
      description: upload.description || ''
    });
    this.showEditModal.set(true);
  }

  /**
   * Save edited upload
   */
  saveEdit(): void {
    if (this.editForm.invalid || !this.editingUpload()) {
      return;
    }

    this.isSaving.set(true);
    const uploadId = this.editingUpload()!.id!;

    this.uploadService.updateUpload(uploadId, this.editForm.value).subscribe({
      next: (updatedUpload) => {
        this.uploads.update(uploads =>
          uploads.map(u => u.id === uploadId ? updatedUpload : u)
        );
        this.successMessage.set('Document updated successfully!');
        this.closeEditModal();
        this.isSaving.set(false);
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (error) => {
        console.error('Failed to update upload:', error);
        this.errorMessage.set('Failed to update document');
        this.isSaving.set(false);
      }
    });
  }

  /**
   * Delete an upload
   */
  deleteUpload(upload: Upload): void {
    if (!confirm(`Are you sure you want to delete "${upload.original_name}"?`)) {
      return;
    }

    this.uploadService.deleteUpload(upload.id!).subscribe({
      next: () => {
        this.uploads.update(uploads => uploads.filter(u => u.id !== upload.id));
        this.successMessage.set('Document deleted successfully!');
        setTimeout(() => this.successMessage.set(''), 3000);
      },
      error: (error) => {
        console.error('Failed to delete upload:', error);
        this.errorMessage.set('Failed to delete document');
      }
    });
  }

  /**
   * Open upload modal
   */
  openUploadModal(): void {
    this.selectedFile = null;
    this.uploadForm.reset();
    this.showUploadModal.set(true);
  }

  /**
   * Close upload modal
   */
  closeUploadModal(): void {
    this.showUploadModal.set(false);
    this.selectedFile = null;
    this.uploadForm.reset();
  }

  /**
   * Close edit modal
   */
  closeEditModal(): void {
    this.showEditModal.set(false);
    this.editingUpload.set(null);
    this.editForm.reset();
  }

  /**
   * Format file size for display
   */
  formatFileSize(bytes: number | undefined): string {
    if (!bytes) return 'N/A';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  /**
   * Get file download URL
   */
  getFileUrl(filename: string): string {
    return this.uploadService.getFileUrl(filename);
  }
}
