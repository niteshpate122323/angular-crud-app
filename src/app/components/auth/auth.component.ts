import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',  // <-- this must match <app-auth>
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './auth.component.html'
})
export class AuthComponent {
  email = '';
  password = '';
  isLogin = true;
  error = '';

  constructor(private authService: AuthService) {}

  async submit() {
    this.error = '';
    try {
      const res = this.isLogin
        ? await this.authService.signIn(this.email, this.password)
        : await this.authService.signUp(this.email, this.password);
      console.log(res);
    } catch (err: any) {
      this.error = err.message;
    }
  }

  toggleMode() {
    this.isLogin = !this.isLogin;
  }
}
