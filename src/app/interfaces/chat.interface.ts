/**
 * Chat message interface
 */
export interface Chat {
  id?: number;
  user_id?: number;
  fullname: string;
  message: string;
  date: string;
}

/**
 * Chat create request interface
 */
export interface ChatCreate {
  message: string;
}
