import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Doctor, DoctorSchedule } from '../models/api.models';

export interface DoctorRoleUser {
  id: number;
  fullName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1/doctors';

  getAllDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(this.apiUrl);
  }

  searchBySpecialization(specialization: string): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.apiUrl}/search`, {
      params: { specialization }
    });
  }

  getDoctorSchedules(doctorId: number): Observable<DoctorSchedule[]> {
    return this.http.get<DoctorSchedule[]>(`${this.apiUrl}/${doctorId}/schedules`);
  }

  // Admin: Fetch all registered users with DOCTOR role for dropdown selection
  getDoctorRoleUsers(): Observable<DoctorRoleUser[]> {
    return this.http.get<DoctorRoleUser[]>('http://localhost:8080/api/v1/users/doctors');
  }

  // Admin: Create a new doctor profile linked to a registered user account
  createDoctorProfile(payload: {
    userId: number;
    specialization: string;
    slmcRegNo: string;
    consultationFee: number;
    maxPatientsPerSession: number;
  }): Observable<Doctor> {
    return this.http.post<Doctor>(this.apiUrl, payload);
  }

  // Doctor / Admin: Create a new consultation session schedule
  createSchedule(payload: {
    doctorId: number;
    scheduleDate: string;
    startTime: string;
    endTime: string;
    maxPatients: number;
  }): Observable<DoctorSchedule> {
    return this.http.post<DoctorSchedule>(`${this.apiUrl}/schedules`, payload);
  }
}