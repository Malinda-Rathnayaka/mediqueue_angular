import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AppointmentResponse } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/appointments';

  bookAppointment(scheduleId: number, symptoms: string): Observable<AppointmentResponse> {
    return this.http.post<AppointmentResponse>(this.apiUrl, { scheduleId, symptoms });
  }

  getMyAppointments(): Observable<AppointmentResponse[]> {
    return this.http.get<AppointmentResponse[]>(`${this.apiUrl}/my-appointments`);
  }

  cancelAppointment(appointmentId: number): Observable<AppointmentResponse> {
    return this.http.patch<AppointmentResponse>(`${this.apiUrl}/${appointmentId}/cancel`, {});
  }

  getLiveQueueStatus(scheduleId: number): Observable<{ scheduleId: number; currentServingToken: number }> {
    return this.http.get<{ scheduleId: number; currentServingToken: number }>(
      `${this.apiUrl}/schedules/${scheduleId}/live-status`
    );
  }
}