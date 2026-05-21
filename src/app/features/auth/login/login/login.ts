import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule, MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import { AuthService } from '../../../../core/service/auth/auth.service';
import { LoginDto } from '../../../../core/model/auth/Login.dto';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { SessionService } from '../../../../core/service/session/session.service';
@Component({
  selector: 'app-login',
  imports: [
    MatCardModule,
    MatTabsModule,
    MatFormFieldModule,
    MatIcon,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
    ReactiveFormsModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  hide = true;
  credetials: LoginDto | null = null;
  loginForm!: FormGroup;
  constructor(
    private authService: AuthService,
    private sessionService: SessionService,
    private fb: FormBuilder,
    private routes: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  loggin() {
    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.sessionService.setSession(res);
        this.sessionService.redirectByRole();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
