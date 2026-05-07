import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DocumentShare, SharedDocument } from '../interfaces';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ShareService {
  private apiUrl = 'http://localhost:8000/api';
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  /**
   * Share a document with another user
   */
  shareDocument(uploadId: number, sharedWithId: number): Observable<DocumentShare> {
    return this.http.post<DocumentShare>(
      `${this.apiUrl}/shares/`,
      { upload_id: uploadId, shared_with_id: sharedWithId },
      { headers: this.getHeaders() }
    );
  }

  /**
   * Get documents shared with the current user
   */
  getSharedWithMe(): Observable<SharedDocument[]> {
    return this.http.get<SharedDocument[]>(
      `${this.apiUrl}/shares/received`,
      { headers: this.getHeaders() }
    );
  }

  /**
   * Get documents the current user has shared with others
   */
  getMySharedDocuments(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/shares/sent`,
      { headers: this.getHeaders() }
    );
  }

  /**
   * Remove a share (unshare document)
   */
  unshare(shareId: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/shares/${shareId}`,
      { headers: this.getHeaders() }
    );
  }
}
