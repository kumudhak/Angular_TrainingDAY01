import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Chat, ChatCreate } from '../interfaces';
import { AuthService } from './auth.service';

/**
 * Chat Service
 * Handles chat message operations
 */
@Injectable({
  providedIn: 'root'
})
export class ChatService {
  // API base URL
  private readonly apiUrl = 'http://localhost:3000/api/chats';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  /**
   * Get all chat messages
   */
  getAllChats(): Observable<Chat[]> {
    return this.http.get<Chat[]>(this.apiUrl, {
      headers: this.authService.getAuthHeaders()
    });
  }

  /**
   * Send a new chat message
   * @param data - Chat message data
   */
  sendMessage(data: ChatCreate): Observable<Chat> {
    return this.http.post<Chat>(this.apiUrl, data, {
      headers: this.authService.getAuthHeaders()
    });
  }

  /**
   * Clear all chat messages
   */
  clearAllChats(): Observable<void> {
    return this.http.delete<void>(this.apiUrl, {
      headers: this.authService.getAuthHeaders()
    });
  }
}
