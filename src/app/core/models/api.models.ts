export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: 'PATIENT' | 'DOCTOR' | 'ADMIN';
}

export interface AuthResponse {
  token: string;
  email: string;
  fullName: string;
  role: 'PATIENT' | 'DOCTOR' | 'ADMIN';
}

export interface Doctor {
  id: number;
  fullName: string;
  email: string;
  specialization: string;
  consultationFee: number;
  maxPatientsPerSession: number;
}

export interface DoctorSchedule {
  id: number;
  doctorId: number;
  doctorName: string;
  specialization: string;
  scheduleDate: string;
  startTime: string;
  endTime: string;
  currentBookedCount: number;
  maxPatients: number;
  currentServingToken: number;
  status: 'AVAILABLE' | 'FULL' | 'COMPLETED' | 'CANCELLED';
}

export interface AppointmentResponse {
  id: number;
  tokenNumber: number;
  patientName: string;
  doctorName: string;
  specialization: string;
  scheduleDate: string;
  startTime: string;
  symptoms: string;
  status: 'BOOKED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}