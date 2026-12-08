import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { DoctorService } from '../../../core/services/doctor.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { AuthService } from '../../../core/services/auth.service';
import { Doctor, DoctorSchedule } from '../../../core/models/api.models';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './doctor-dashboard.component.html'
})
export class DoctorDashboardComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private appointmentService = inject(AppointmentService);
  private authService = inject(AuthService);

  doctorProfile: Doctor | null = null;
  schedules: DoctorSchedule[] = [];

  newSchedule = {
    scheduleDate: '',
    startTime: '09:00:00',
    endTime: '12:00:00',
    maxPatients: 25
  };

  statusMessage = '';
  errorMessage = '';

  ngOnInit(): void {
    this.loadDoctorData();
  }

  loadDoctorData(): void {
    const currentUser = this.authService.getCurrentUser();
    this.doctorService.getAllDoctors().subscribe({
      next: (doctors) => {
        const match = doctors.find((d) => d.email === currentUser?.email);
        if (match) {
          this.doctorProfile = match;
          this.loadSchedules(match.id);
        } else {
          this.errorMessage = 'Doctor profile not linked yet. Please ask an Admin to create your Doctor profile.';
        }
      },
      error: () => (this.errorMessage = 'Failed to load doctor profile.')
    });
  }

  loadSchedules(doctorId: number): void {
    this.doctorService.getDoctorSchedules(doctorId).subscribe({
      next: (data) => (this.schedules = data)
    });
  }

  createSession(): void {
    if (!this.doctorProfile) return;
    this.statusMessage = '';
    this.errorMessage = '';

    this.doctorService
      .createSchedule({
        doctorId: this.doctorProfile.id,
        ...this.newSchedule
      })
      .subscribe({
        next: () => {
          this.statusMessage = 'New OPD session created successfully!';
          this.loadSchedules(this.doctorProfile!.id);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Failed to create schedule.';
        }
      });
  }

  callNextPatient(scheduleId: number): void {
    this.statusMessage = '';
    this.errorMessage = '';

    this.appointmentService.advanceNextToken(scheduleId).subscribe({
      next: (updatedSchedule) => {
        this.statusMessage = `Redis Live Queue Updated — Now Serving Token #${updatedSchedule.currentServingToken}`;
        if (this.doctorProfile) {
          this.loadSchedules(this.doctorProfile.id);
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Could not advance queue token.';
      }
    });
  }
}