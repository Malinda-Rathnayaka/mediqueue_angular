import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../../../shared/navbar/navbar.component';
import { DoctorService } from '../../../core/services/doctor.service';
import { AppointmentService } from '../../../core/services/appointment.service';
import { AppointmentResponse, Doctor, DoctorSchedule } from '../../../core/models/api.models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  private doctorService = inject(DoctorService);
  private appointmentService = inject(AppointmentService);

  doctors: Doctor[] = [];
  selectedDoctor: Doctor | null = null;
  schedules: DoctorSchedule[] = [];
  myAppointments: AppointmentResponse[] = [];

  searchQuery = '';
  symptomsInput = '';
  selectedScheduleId: number | null = null;

  statusMessage = '';
  errorMessage = '';
  isBooking = false;

  ngOnInit(): void {
    this.loadDoctors();
    this.loadMyAppointments();
  }

  loadDoctors(): void {
    if (this.searchQuery.trim()) {
      this.doctorService.searchBySpecialization(this.searchQuery.trim()).subscribe({
        next: (data) => (this.doctors = data),
        error: () => (this.errorMessage = 'Failed to search doctors.')
      });
    } else {
      this.doctorService.getAllDoctors().subscribe({
        next: (data) => (this.doctors = data),
        error: () => (this.errorMessage = 'Failed to load doctors.')
      });
    }
  }

  selectDoctor(doctor: Doctor): void {
    this.selectedDoctor = doctor;
    this.selectedScheduleId = null;
    this.doctorService.getDoctorSchedules(doctor.id).subscribe({
      next: (data) => (this.schedules = data),
      error: () => (this.errorMessage = 'Could not fetch schedules for this doctor.')
    });
  }

  confirmBooking(scheduleId: number): void {
    this.isBooking = true;
    this.statusMessage = '';
    this.errorMessage = '';

    this.appointmentService.bookAppointment(scheduleId, this.symptomsInput || 'General OPD Consultation').subscribe({
      next: (res) => {
        this.isBooking = false;
        this.statusMessage = `Token #${res.tokenNumber} booked successfully with ${res.doctorName}!`;
        this.symptomsInput = '';
        this.selectedScheduleId = null;
        this.loadMyAppointments();
        if (this.selectedDoctor) {
          this.selectDoctor(this.selectedDoctor);
        }
      },
      error: (err) => {
        this.isBooking = false;
        this.errorMessage = err.error?.message || 'Booking failed. Session may be full or already booked.';
      }
    });
  }

  loadMyAppointments(): void {
    this.appointmentService.getMyAppointments().subscribe({
      next: (data) => (this.myAppointments = data)
    });
  }

  cancelBooking(id: number): void {
    this.appointmentService.cancelAppointment(id).subscribe({
      next: () => {
        this.statusMessage = 'Appointment cancelled.';
        this.loadMyAppointments();
      },
      error: (err) => (this.errorMessage = err.error?.message || 'Unable to cancel appointment.')
    });
  }
}