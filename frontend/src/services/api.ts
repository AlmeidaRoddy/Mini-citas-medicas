import axios, { AxiosError } from 'axios';
import { Appointment, CreateAppointmentDTO, UpdateAppointmentDTO, ApiResponse } from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const appointmentService = {
  getAll: async (): Promise<Appointment[]> => {
    const response = await api.get<ApiResponse<Appointment[]>>('/appointments');
    return response.data.data || [];
  },

  getById: async (id: number): Promise<Appointment> => {
    const response = await api.get<ApiResponse<Appointment>>(`/appointments/${id}`);
    if (!response.data.data) throw new Error(response.data.message || 'Cita no encontrada');
    return response.data.data;
  },

  create: async (data: CreateAppointmentDTO): Promise<Appointment> => {
    const response = await api.post<ApiResponse<Appointment>>('/appointments', data);
    if (!response.data.data) throw new Error(response.data.message || 'Error al crear cita');
    return response.data.data;
  },

  update: async (id: number, data: UpdateAppointmentDTO): Promise<Appointment> => {
    const response = await api.put<ApiResponse<Appointment>>(`/appointments/${id}`, data);
    if (!response.data.data) throw new Error(response.data.message || 'Error al actualizar cita');
    return response.data.data;
  },

  updateStatus: async (id: number, status: string): Promise<Appointment> => {
    const response = await api.patch<ApiResponse<Appointment>>(`/appointments/${id}/status`, { status });
    if (!response.data.data) throw new Error(response.data.message || 'Error al actualizar estado');
    return response.data.data;
  },

  delete: async (id: number): Promise<void> => {
    const response = await api.delete<ApiResponse<void>>(`/appointments/${id}`);
    if (!response.data.success) throw new Error(response.data.message || 'Error al eliminar cita');
  }
};

export function handleApiError(error: unknown): string {
  if (error instanceof AxiosError) {
    if (error.response?.data?.message) {
      return error.response.data.message;
    }
    if (error.response?.data?.errors) {
      return error.response.data.errors.map((err: { message: string }) => err.message).join(', ');
    }
    return error.message;
  }
  if (error instanceof Error) return error.message;
  return 'Error desconocido';
}

export default api;
