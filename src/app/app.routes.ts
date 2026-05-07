import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards';

// Import components
import { Welcome } from './welcome/welcome';
import { Login } from './login/login';
import { LoginSuccessfull } from './login-successfull/login-successfull';
import { Register } from './register/register';
import { RegisterSuccessfull } from './register-successfull/register-successfull';
import { UsersList } from './users-list/users-list';
import { EditUser } from './edit-user/edit-user';
import { ChatList } from './chat-list/chat-list';
import { DocumentList } from './document-list/document-list';
import { Logout } from './logout/logout';

/**
 * Application Routes Configuration
 */
export const routes: Routes = [
  // Public routes
  { path: '', component: Welcome },
  { path: 'welcome', component: Welcome },
  { path: 'login', component: Login, canActivate: [guestGuard] },
  { path: 'register', component: Register, canActivate: [guestGuard] },
  { path: 'register-successful', component: RegisterSuccessfull, canActivate: [guestGuard] },

  // Protected routes (require authentication)
  { path: 'login-successful', component: LoginSuccessfull, canActivate: [authGuard] },
  { path: 'users', component: UsersList, canActivate: [authGuard] },
  { path: 'users/edit/:id', component: EditUser, canActivate: [authGuard] },
  { path: 'chat', component: ChatList, canActivate: [authGuard] },
  { path: 'documents', component: DocumentList, canActivate: [authGuard] },
  { path: 'logout', component: Logout, canActivate: [authGuard] },

  // Wildcard route - redirect to welcome
  { path: '**', redirectTo: '' }
];
