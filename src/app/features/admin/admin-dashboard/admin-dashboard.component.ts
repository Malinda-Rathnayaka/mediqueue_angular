import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { DoctorService, DoctorRoleUser } from '../../../core/services/doctor.service';
import { Doctor } from '../../../core/models/api.models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './admin-dashboard.component.html'
})
export class AdminDashboardComponent implements OnInit {
  private doctorService = inject(DoctorService);

  doctors: Doctor[] = [];
  doctorUsers: DoctorRoleUser[] = [];

  doctorForm = {
    userId: 0,
    specialization: '',
    slmcRegNo: '',
    consultationFee: 2500,
    maxPatientsPerSession: 20
  };

  statusMessage = '';
  errorMessage = '';

  ngOnInit(): void {
    this.loadDoctors();
    this.loadDoctorUsers();
  }

  loadDoctors(): void {
    this.doctorService.getAllDoctors().subscribe({
      next: (data) => (this.doctors = data)
    });
  }

  loadDoctorUsers(): void {
    this.doctorService.getDoctorRoleUsers().subscribe({
      next: (users) => {
        this.doctorUsers = users;
        if (users.length > 0) {
          this.doctorForm.userId = users[0].id;
        }
      },
      error: () => {
        this.errorMessage = 'Failed to load registered doctor accounts.';
      }
    });
  }

  onCreateDoctor(): void {
    this.statusMessage = '';
    this.errorMessage = '';

    this.doctorService.createDoctorProfile(this.doctorForm).subscribe({
      next: (doc) => {
        this.statusMessage = `Doctor profile created for ${doc.fullName} (${doc.specialization})!`;
        this.doctorForm.specialization = '';
        this.doctorForm.slmcRegNo = '';
        this.loadDoctors();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to create doctor profile.';
      }
    });
  }
}