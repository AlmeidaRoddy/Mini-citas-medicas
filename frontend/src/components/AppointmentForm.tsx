import { useState, useEffect } from 'react';
import { Appointment, CreateAppointmentDTO } from '../types';
import './AppointmentForm.css';

interface AppointmentFormProps {
  appointment?: Appointment | null;
  onSubmit: (data: CreateAppointmentDTO) => void;
  onClose: () => void;
  isLoading?: boolean;
}

export function AppointmentForm({ appointment, onSubmit, onClose, isLoading }: AppointmentFormProps) {
  const [formData, setFormData] = useState<CreateAppointmentDTO>({
    patientName: '',
    doctorName: '',
    appointmentDate: '',
    reason: '',
    status: 'pendiente'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (appointment) {
      setFormData({
        patientName: appointment.patientName,
        doctorName: appointment.doctorName,
        appointmentDate: appointment.appointmentDate.slice(0, 16),
        reason: appointment.reason,
        status: appointment.status
      });
    }
  }, [appointment]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.patientName.trim() || formData.patientName.length < 2) {
      newErrors.patientName = 'El nombre debe tener al menos 2 caracteres';
    }
    if (!formData.doctorName.trim() || formData.doctorName.length < 2) {
      newErrors.doctorName = 'El nombre del doctor debe tener al menos 2 caracteres';
    }
    if (!formData.appointmentDate) {
      newErrors.appointmentDate = 'La fecha es requerida';
    }
    if (!formData.reason.trim() || formData.reason.length < 5) {
      newErrors.reason = 'El motivo debe tener al menos 5 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        appointmentDate: new Date(formData.appointmentDate).toISOString()
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{appointment ? 'Editar Cita' : 'Nueva Cita'}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="appointment-form">
          <div className="form-group">
            <label htmlFor="patientName">Nombre del Paciente</label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder="Ingrese nombre del paciente"
              className={errors.patientName ? 'input-error' : ''}
            />
            {errors.patientName && <span className="error-text">{errors.patientName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="doctorName">Nombre del Doctor</label>
            <input
              type="text"
              id="doctorName"
              name="doctorName"
              value={formData.doctorName}
              onChange={handleChange}
              placeholder="Ingrese nombre del doctor"
              className={errors.doctorName ? 'input-error' : ''}
            />
            {errors.doctorName && <span className="error-text">{errors.doctorName}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="appointmentDate">Fecha de la Cita</label>
            <input
              type="datetime-local"
              id="appointmentDate"
              name="appointmentDate"
              value={formData.appointmentDate}
              onChange={handleChange}
              className={errors.appointmentDate ? 'input-error' : ''}
            />
            {errors.appointmentDate && <span className="error-text">{errors.appointmentDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="reason">Motivo de la Consulta</label>
            <textarea
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Describa el motivo de la consulta"
              rows={3}
              className={errors.reason ? 'input-error' : ''}
            />
            {errors.reason && <span className="error-text">{errors.reason}</span>}
          </div>

          {appointment && (
            <div className="form-group">
              <label htmlFor="status">Estado</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pendiente">Pendiente</option>
                <option value="confirmada">Confirmada</option>
                <option value="cancelada">Cancelada</option>
              </select>
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn-submit" disabled={isLoading}>
              {isLoading ? 'Guardando...' : (appointment ? 'Actualizar' : 'Crear Cita')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
