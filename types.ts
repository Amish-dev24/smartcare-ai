
export type Role = 'Patient' | 'Provider' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Provider {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  hourlyRate: number;
  isVerified: boolean;
  isAvailable: boolean;
  location: string;
  distance: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export enum AppointmentStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface Appointment {
  id: string;
  patientId: string;
  providerId: string;
  providerName: string;
  service: string;
  date: string;
  time: string;
  status: AppointmentStatus;
}
