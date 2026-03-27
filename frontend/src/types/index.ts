export type AppointmentStatus = 'pendiente' | 'confirmada' | 'cancelada';

export interface Appointment {
  id: number;
  patientName: string;
  doctorName: string;
  appointmentDate: string;
  reason: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface CreateAppointmentDTO {
  patientName: string;
  doctorName: string;
  appointmentDate: string;
  reason: string;
  status?: AppointmentStatus;
}

export interface UpdateAppointmentDTO {
  patientName?: string;
  doctorName?: string;
  appointmentDate?: string;
  reason?: string;
  status?: AppointmentStatus;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: { field: string; message: string }[];
}
