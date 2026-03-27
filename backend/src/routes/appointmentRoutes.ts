import { Router, Request, Response } from 'express';
import { AppointmentService } from '../services/appointmentService';
import {
  createAppointmentValidation,
  updateAppointmentValidation,
  statusUpdateValidation,
  idParamValidation,
  handleValidationErrors
} from '../utils/validators';

const router = Router();

router.get('/', (req: Request, res: Response) => {
  try {
    const appointments = AppointmentService.getAll();
    res.json({
      success: true,
      data: appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener las citas'
    });
  }
});

router.get('/:id', idParamValidation, handleValidationErrors, (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const appointment = AppointmentService.getById(id);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Cita no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener la cita'
    });
  }
});

router.post('/', createAppointmentValidation, handleValidationErrors, (req: Request, res: Response) => {
  try {
    const appointment = AppointmentService.create(req.body);
    res.status(201).json({
      success: true,
      data: appointment,
      message: 'Cita creada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al crear la cita'
    });
  }
});

router.put('/:id', updateAppointmentValidation, handleValidationErrors, (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const appointment = AppointmentService.update(id, req.body);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Cita no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: appointment,
      message: 'Cita actualizada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar la cita'
    });
  }
});

router.patch('/:id/status', statusUpdateValidation, handleValidationErrors, (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const appointment = AppointmentService.updateStatus(id, status);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Cita no encontrada'
      });
    }
    
    res.json({
      success: true,
      data: appointment,
      message: 'Estado de la cita actualizado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el estado'
    });
  }
});

router.delete('/:id', idParamValidation, handleValidationErrors, (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const deleted = AppointmentService.delete(id);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Cita no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Cita eliminada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar la cita'
    });
  }
});

export default router;
