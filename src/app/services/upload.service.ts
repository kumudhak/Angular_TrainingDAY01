import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Upload, UploadUpdate } from '../interfaces';
import { AuthService } from './auth.service';

/**
 * Upload Service
 * Handles document/file upload operations
 */
@Injectable({
  providedIn: 'root'
})
export class UploadService {
  // API base URL
  private readonly apiUrl = 'http://localhost:3000/api/uploads';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  /**
   * Get all uploads
   */
  getAllUploads(): Observable<Upload[]> {
    return this.http.get<Upload[]>(this.apiUrl, {
      headers: this.authService.getAuthHeaders()
    });
  }

  /**
   * Get upload by ID
   * @param id - Upload ID
   */
  getUploadById(id: number): Observable<Upload> {
    return this.http.get<Upload>(`${this.apiUrl}/${id}`, {
      headers: this.authService.getAuthHeaders()
    });
  }

  /**
   * Upload a new file
   * @param file - File to upload
   * @param description - Optional description
   */
  uploadFile(file: File, description: string = ''): Observable<Upload> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('description', description);

    const token = this.authService.getToken();
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    return this.http.post<Upload>(this.apiUrl, formData, { headers });
  }

  /**
   * Update upload metadata
   * @param id - Upload ID
   * @param data - Updated data
   */
  updateUpload(id: number, data: UploadUpdate): Observable<Upload> {
    return this.http.put<Upload>(`${this.apiUrl}/${id}`, data, {
      headers: this.authService.getAuthHeaders()
    });
  }

  /**
   * Delete upload
   * @param id - Upload ID
   */
  deleteUpload(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.authService.getAuthHeaders()
    });
  }

  /**
   * Get file download URL
   * @param filename - Filename
   */
  getFileUrl(filename: string): string {
    return `http://localhost:3000/uploads/${filename}`;
  }
}
