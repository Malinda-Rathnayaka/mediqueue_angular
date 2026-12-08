import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppointmentResponse, DoctorSchedule } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/appointments';

  // Patient: Book a sequential queue token for a specific schedule
  bookAppointment(scheduleId: number, symptoms: string): Observable<AppointmentResponse> {
    return this.http.post<AppointmentResponse>(this.apiUrl, { scheduleId, symptoms });
  }

  // Patient: Retrieve personal appointment history and active tokens
  getMyAppointments(): Observable<AppointmentResponse[]> {
    return this.http.get<AppointmentResponse[]>(`${this.apiUrl}/my-appointments`);
  }

  // Patient: Cancel an active appointment
  cancelAppointment(appointmentId: number): Observable<AppointmentResponse> {
    return this.http.patch<AppointmentResponse>(`${this.apiUrl}/${appointmentId}/cancel`, {});
  }

  // Authenticated: Fetch real-time serving token via Redis cache
  getLiveQueueStatus(scheduleId: number): Observable<{ scheduleId: number; currentServingToken: number }> {
    return this.http.get<{ scheduleId: number; currentServingToken: number }>(
      `${this.apiUrl}/schedules/${scheduleId}/live-status`
    );
  }

  // Doctor / Admin: Advance live queue token and update Redis cache
  advanceNextToken(scheduleId: number): Observable<DoctorSchedule> {
    return this.http.patch<DoctorSchedule>(
      `${this.apiUrl}/schedules/${scheduleId}/next-token`,
      {}
    );
  }
}