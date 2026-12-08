import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { RegisterRequest } from '../../../core/models/api.models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  formData: RegisterRequest = {
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    role: 'PATIENT'
  };

  isLoading = false;
  errorMessage = '';

  onSubmit(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register(this.formData).subscribe({
      next: (res) => {
        this.isLoading = false;
        const role = (res.role || '').toUpperCase();

        // Redirect user to the appropriate dashboard based on their assigned RBAC role
        if (role.includes('DOCTOR')) {
          this.router.navigate(['/doctor/dashboard']);
        } else if (role.includes('ADMIN')) {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/patient/dashboard']);
        }
      },
      error: (err) => {
        this.isLoading = false;
        if (err.error?.details) {
          // Aggregate field-level validation error messages from backend response
          this.errorMessage = Object.values(err.error.details).join(' | ');
        } else {
          this.errorMessage = err.error?.message || 'Registration failed. Please check your details.';
        }
      },
    });
  }
}