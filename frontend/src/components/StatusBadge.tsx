import { AppointmentStatus } from '../types';
import './StatusBadge.css';

interface StatusBadgeProps {
  status: AppointmentStatus;
}

const statusConfig: Record<AppointmentStatus, { label: string; className: string }> = {
  pendiente: { label: 'Pendiente', className: 'status-pending' },
  confirmada: { label: 'Confirmada', className: 'status-confirmed' },
  cancelada: { label: 'Cancelada', className: 'status-cancelled' }
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span className={`status-badge ${config.className}`}>
      {config.label}
    </span>
  );
}
