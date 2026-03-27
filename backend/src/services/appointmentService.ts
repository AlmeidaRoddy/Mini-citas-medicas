import db from '../models/database';
import { Appointment, CreateAppointmentDTO, UpdateAppointmentDTO } from '../types';

export class AppointmentService {
  static getAll(): Appointment[] {
    const stmt = db.prepare('SELECT * FROM appointments ORDER BY appointmentDate DESC');
    return stmt.all() as Appointment[];
  }

  static getById(id: number): Appointment | undefined {
    const stmt = db.prepare('SELECT * FROM appointments WHERE id = ?');
    return stmt.get(id) as Appointment | undefined;
  }

  static create(data: CreateAppointmentDTO): Appointment {
    const createdAt = new Date().toISOString();
    const status = data.status || 'pendiente';
    
    const stmt = db.prepare(`
      INSERT INTO appointments (patientName, doctorName, appointmentDate, reason, status, createdAt)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    
    const result = stmt.run(
      data.patientName,
      data.doctorName,
      data.appointmentDate,
      data.reason,
      status,
      createdAt
    );
    
    return this.getById(result.lastInsertRowid as number)!;
  }

  static update(id: number, data: UpdateAppointmentDTO): Appointment | null {
    const existing = this.getById(id);
    if (!existing) return null;

    const fields: string[] = [];
    const values: (string | number)[] = [];

    if (data.patientName !== undefined) {
      fields.push('patientName = ?');
      values.push(data.patientName);
    }
    if (data.doctorName !== undefined) {
      fields.push('doctorName = ?');
      values.push(data.doctorName);
    }
    if (data.appointmentDate !== undefined) {
      fields.push('appointmentDate = ?');
      values.push(data.appointmentDate);
    }
    if (data.reason !== undefined) {
      fields.push('reason = ?');
      values.push(data.reason);
    }
    if (data.status !== undefined) {
      fields.push('status = ?');
      values.push(data.status);
    }

    if (fields.length === 0) return existing;

    values.push(id);
    const stmt = db.prepare(`UPDATE appointments SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return this.getById(id) || null;
  }

  static updateStatus(id: number, status: string): Appointment | null {
    const existing = this.getById(id);
    if (!existing) return null;

    const stmt = db.prepare('UPDATE appointments SET status = ? WHERE id = ?');
    stmt.run(status, id);

    return this.getById(id) || null;
  }

  static delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM appointments WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
}
