/**
 * User interface representing user data structure
 */
export interface User {
  id?: number;
  fullname: string;
  email: string;
  password?: string;
  created_at?: string;
}

/**
 * Login credentials interface
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Registration data interface
 */
export interface RegisterData {
  fullname: string;
  email: string;
  password: string;
  confirm_password: string;
}

/**
 * Auth response from login API
 */
export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}
