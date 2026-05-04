import { Component, signal } from '@angular/core';
import { Welcome } from './welcome/welcome';
import { Login } from './login/login';
import { Logout } from './logout/logout';
import { LoginSuccessfull } from './login-successfull/login-successfull';
import { Register } from './register/register';
import { RegisterSuccessfull } from './register-successfull/register-successfull';

@Component({
  selector: 'app-root',
  imports: [Welcome ,Login,Logout,LoginSuccessfull,Register,RegisterSuccessfull],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dashboard');
}
