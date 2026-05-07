import { Component, OnInit, signal, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ChatService } from '../services/chat.service';
import { AuthService } from '../services/auth.service';
import { Chat, User } from '../interfaces';

/**
 * Chat List Component
 * Group chat with real-time messaging
 */
@Component({
  selector: 'app-chat-list',
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './chat-list.html',
  styleUrl: './chat-list.scss',
})
export class ChatList implements OnInit, AfterViewChecked {
  // Reference to chat container for auto-scroll
  @ViewChild('chatContainer') chatContainer!: ElementRef;

  // Chat form
  chatForm!: FormGroup;

  // Signals for state management
  chats = signal<Chat[]>([]);
  currentUser = signal<User | null>(null);
  isLoading = signal<boolean>(true);
  isSending = signal<boolean>(false);
  errorMessage = signal<string>('');

  private shouldScroll = false;

  constructor(
    private fb: FormBuilder,
    private chatService: ChatService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.currentUser.set(this.authService.getLoggedInUser());
    this.loadChats();
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  /**
   * Initialize chat form
   */
  private initForm(): void {
    this.chatForm = this.fb.group({
      message: ['', [Validators.required, Validators.minLength(1)]]
    });
  }

  /**
   * Load all chats from API
   */
  loadChats(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.chatService.getAllChats().subscribe({
      next: (chats) => {
        this.chats.set(chats);
        this.isLoading.set(false);
        this.shouldScroll = true;
      },
      error: (error) => {
        console.error('Failed to load chats:', error);
        this.errorMessage.set('Failed to load messages');
        this.isLoading.set(false);
      }
    });
  }

  /**
   * Send a new message
   */
  sendMessage(): void {
    if (this.chatForm.invalid || this.isSending()) {
      return;
    }

    this.isSending.set(true);
    const message = this.chatForm.value.message.trim();

    this.chatService.sendMessage({ message }).subscribe({
      next: (newChat) => {
        // Add new message to list
        this.chats.update(chats => [...chats, newChat]);
        this.chatForm.reset();
        this.isSending.set(false);
        this.shouldScroll = true;
      },
      error: (error) => {
        console.error('Failed to send message:', error);
        this.errorMessage.set('Failed to send message');
        this.isSending.set(false);
      }
    });
  }

  /**
   * Refresh chat messages
   */
  refreshChats(): void {
    this.loadChats();
  }

  /**
   * Check if message is from current user
   */
  isOwnMessage(chat: Chat): boolean {
    return chat.fullname === this.currentUser()?.fullname;
  }

  /**
   * Scroll chat container to bottom
   */
  private scrollToBottom(): void {
    if (this.chatContainer) {
      const element = this.chatContainer.nativeElement;
      element.scrollTop = element.scrollHeight;
    }
  }

  /**
   * Format date for display
   */
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString();
  }
}
