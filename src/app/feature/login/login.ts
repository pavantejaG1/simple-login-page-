import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth';

@Component({
  selector: 'app-login',
  standalone: false, // Reverted to non-standalone
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  submitting = false;
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get f() { return this.loginForm.controls; }

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }
    this.submitting = true;
    const { username, password } = this.loginForm.value;
    this.auth.login(username, password).subscribe({
      next: (res:any) => {
        // store token (demo: localStorage). For production prefer HttpOnly cookie.
        localStorage.setItem('jwt', res.token);
        this.router.navigate(['/home']);
      },
      error: (err: { error: string; }) => {
        this.error = err.error || 'Login failed';
        this.submitting = false;
      }
    });
    this.router.navigate(['/home']);
  }

}