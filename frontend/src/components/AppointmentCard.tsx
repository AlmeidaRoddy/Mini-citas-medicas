import { Appointment, AppointmentStatus } from '../types';
import { StatusBadge } from './StatusBadge';
import './AppointmentCard.css';

interface AppointmentCardProps {
  appointment: Appointment;
  onView: (appointment: Appointment) => void;
  onStatusChange: (id: number, status: AppointmentStatus) => void;
  onDelete: (id: number) => void;
}

export function AppointmentCard({ appointment, onView, onStatusChange, onDelete }: AppointmentCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="appointment-card">
      <div className="card-header">
        <StatusBadge status={appointment.status} />
        <span className="card-id">#{appointment.id}</span>
      </div>
      
      <div className="card-body" onClick={() => onView(appointment)}>
        <h3 className="patient-name">{appointment.patientName}</h3>
        <p className="doctor-name">
          <span className="icon">👨‍⚕️</span> {appointment.doctorName}
        </p>
        <p className="appointment-date">
          <span className="icon">📅</span> {formatDate(appointment.appointmentDate)}
        </p>
        <p className="reason">{appointment.reason}</p>
      </div>
      
      <div className="card-actions">
        <div className="status-buttons">
          {appointment.status !== 'pendiente' && (
            <button
              className="btn-status btn-pending"
              onClick={() => onStatusChange(appointment.id, 'pendiente')}
            >
              Pendiente
            </button>
          )}
          {appointment.status !== 'confirmada' && (
            <button
              className="btn-status btn-confirmed"
              onClick={() => onStatusChange(appointment.id, 'confirmada')}
            >
              Confirmar
            </button>
          )}
          {appointment.status !== 'cancelada' && (
            <button
              className="btn-status btn-cancelled"
              onClick={() => onStatusChange(appointment.id, 'cancelada')}
            >
              Cancelar
            </button>
          )}
        </div>
        <button className="btn-delete" onClick={() => onDelete(appointment.id)}>
          🗑️
        </button>
      </div>
    </div>
  );
}
