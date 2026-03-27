import { useState, useEffect, useCallback } from 'react';
import { Appointment, AppointmentStatus, CreateAppointmentDTO } from '../types';
import { appointmentService, handleApiError } from '../services/api';
import { AppointmentCard } from '../components/AppointmentCard';
import { AppointmentForm } from '../components/AppointmentForm';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ToastContainer, ToastType } from '../components/Toast';
import './AppointmentsScreen.css';

interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

export function AppointmentsScreen() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [viewingAppointment, setViewingAppointment] = useState<Appointment | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((message: string, type: ToastType) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      const data = await appointmentService.getAll();
      setAppointments(data);
    } catch (error) {
      addToast(handleApiError(error), 'error');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const handleCreate = async (data: CreateAppointmentDTO) => {
    try {
      setSubmitting(true);
      await appointmentService.create(data);
      setShowForm(false);
      fetchAppointments();
      addToast('Cita creada exitosamente', 'success');
    } catch (error) {
      addToast(handleApiError(error), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (data: CreateAppointmentDTO) => {
    if (!editingAppointment) return;
    try {
      setSubmitting(true);
      await appointmentService.update(editingAppointment.id, data);
      setEditingAppointment(null);
      fetchAppointments();
      addToast('Cita actualizada exitosamente', 'success');
    } catch (error) {
      addToast(handleApiError(error), 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id: number, status: AppointmentStatus) => {
    try {
      await appointmentService.updateStatus(id, status);
      fetchAppointments();
      addToast('Estado actualizado exitosamente', 'success');
    } catch (error) {
      addToast(handleApiError(error), 'error');
    }
  };

  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      await appointmentService.delete(deletingId);
      setDeletingId(null);
      fetchAppointments();
      addToast('Cita eliminada exitosamente', 'success');
    } catch (error) {
      addToast(handleApiError(error), 'error');
    }
  };

  const openEditForm = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setShowForm(false);
  };

  return (
    <div className="appointments-screen">
      <header className="screen-header">
        <div className="header-content">
          <h1>📋 Sistema de Citas Médicas</h1>
          <p className="subtitle">Gestiona las citas de tu clínica</p>
        </div>
        <button className="btn-new-appointment" onClick={() => setShowForm(true)}>
          + Nueva Cita
        </button>
      </header>

      <main className="screen-content">
        {loading ? (
          <div className="loading-container">
            <LoadingSpinner size="large" />
          </div>
        ) : appointments.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📅</span>
            <h3>No hay citas programadas</h3>
            <p>Crea tu primera cita médica</p>
            <button className="btn-new-appointment" onClick={() => setShowForm(true)}>
              + Nueva Cita
            </button>
          </div>
        ) : (
          <div className="appointments-grid">
            {appointments.map(appointment => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                onView={setViewingAppointment}
                onStatusChange={handleStatusChange}
                onDelete={setDeletingId}
              />
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <AppointmentForm
          onSubmit={handleCreate}
          onClose={() => setShowForm(false)}
          isLoading={submitting}
        />
      )}

      {editingAppointment && (
        <AppointmentForm
          appointment={editingAppointment}
          onSubmit={handleUpdate}
          onClose={() => setEditingAppointment(null)}
          isLoading={submitting}
        />
      )}

      {viewingAppointment && (
        <div className="modal-overlay" onClick={() => setViewingAppointment(null)}>
          <div className="detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Detalles de la Cita</h2>
              <button className="modal-close" onClick={() => setViewingAppointment(null)}>×</button>
            </div>
            <div className="detail-content">
              <div className="detail-row">
                <span className="detail-label">ID:</span>
                <span className="detail-value">#{viewingAppointment.id}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Paciente:</span>
                <span className="detail-value">{viewingAppointment.patientName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Doctor:</span>
                <span className="detail-value">{viewingAppointment.doctorName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Fecha:</span>
                <span className="detail-value">
                  {new Date(viewingAppointment.appointmentDate).toLocaleString('es-ES')}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Motivo:</span>
                <span className="detail-value">{viewingAppointment.reason}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Estado:</span>
                <span className="detail-value">
                  {viewingAppointment.status.charAt(0).toUpperCase() + viewingAppointment.status.slice(1)}
                </span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Creado:</span>
                <span className="detail-value">
                  {new Date(viewingAppointment.createdAt).toLocaleString('es-ES')}
                </span>
              </div>
            </div>
            <div className="detail-actions">
              <button className="btn-edit" onClick={() => openEditForm(viewingAppointment)}>
                ✏️ Editar
              </button>
            </div>
          </div>
        </div>
      )}

      {deletingId !== null && (
        <ConfirmDialog
          title="Eliminar Cita"
          message="¿Estás seguro de que deseas eliminar esta cita? Esta acción no se puede deshacer."
          confirmText="Eliminar"
          onConfirm={handleDelete}
          onCancel={() => setDeletingId(null)}
        />
      )}

      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
}
