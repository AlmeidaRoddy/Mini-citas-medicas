import { AppointmentService } from '../services/appointmentService';

describe('AppointmentService', () => {
  const testAppointment = {
    patientName: 'Juan Perez',
    doctorName: 'Dr. Smith',
    appointmentDate: '2024-12-25',
    reason: 'Consulta general',
    status: 'pendiente' as const
  };

  describe('create', () => {
    it('should create a new appointment', () => {
      const appointment = AppointmentService.create(testAppointment);
      
      expect(appointment).toBeDefined();
      expect(appointment.patientName).toBe(testAppointment.patientName);
      expect(appointment.doctorName).toBe(testAppointment.doctorName);
      expect(appointment.status).toBe('pendiente');
      expect(appointment.id).toBeGreaterThan(0);
    });
  });

  describe('getAll', () => {
    it('should return all appointments', () => {
      const appointments = AppointmentService.getAll();
      
      expect(Array.isArray(appointments)).toBe(true);
      expect(appointments.length).toBeGreaterThan(0);
    });
  });

  describe('getById', () => {
    it('should return appointment by id', () => {
      const created = AppointmentService.create(testAppointment);
      const appointment = AppointmentService.getById(created.id);
      
      expect(appointment).toBeDefined();
      expect(appointment?.id).toBe(created.id);
    });

    it('should return undefined for non-existent id', () => {
      const appointment = AppointmentService.getById(999999);
      
      expect(appointment).toBeUndefined();
    });
  });

  describe('update', () => {
    it('should update an appointment', () => {
      const created = AppointmentService.create(testAppointment);
      const updated = AppointmentService.update(created.id, {
        patientName: 'Pedro Gomez'
      });
      
      expect(updated).toBeDefined();
      expect(updated?.patientName).toBe('Pedro Gomez');
    });

    it('should return null for non-existent id', () => {
      const updated = AppointmentService.update(999999, {
        patientName: 'Test'
      });
      
      expect(updated).toBeNull();
    });
  });

  describe('updateStatus', () => {
    it('should update appointment status', () => {
      const created = AppointmentService.create(testAppointment);
      const updated = AppointmentService.updateStatus(created.id, 'confirmada');
      
      expect(updated).toBeDefined();
      expect(updated?.status).toBe('confirmada');
    });
  });

  describe('delete', () => {
    it('should delete an appointment', () => {
      const created = AppointmentService.create(testAppointment);
      const deleted = AppointmentService.delete(created.id);
      
      expect(deleted).toBe(true);
      expect(AppointmentService.getById(created.id)).toBeUndefined();
    });

    it('should return false for non-existent id', () => {
      const deleted = AppointmentService.delete(999999);
      
      expect(deleted).toBe(false);
    });
  });
});
