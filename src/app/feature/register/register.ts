import { Component } from '@angular/core';
import { AuthService } from '../../auth/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class RegisterComponent {
  username = "";
  password = "";
  

  constructor(private auth: AuthService, private router: Router) {}

  onRegister() {
    // You should typically collect input data here. Using dummy data for now:

    
    // Call the register method from the AuthService
    this.auth.register(this.username, this.password).subscribe({
      next: (response) => {
        // Handle successful registration (e.g., log response, show message)
        console.log('Registration successful!', response);
        alert('Registration successful! Please log in.');
        
        // Redirect to the login page after successful registration
        this.router.navigate(['/login']); 
      },
      error: (error) => {
        // Handle registration failure (e.g., show error message to user)
        console.error('Registration failed:', error);
        alert('Registration failed. Please try again.');
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

}
