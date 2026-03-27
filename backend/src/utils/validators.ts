import { body, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const createAppointmentValidation = [
  body('patientName')
    .trim()
    .notEmpty()
    .withMessage('El nombre del paciente es requerido')
    .isLength({ min: 2 })
    .withMessage('El nombre debe tener al menos 2 caracteres'),
  
  body('doctorName')
    .trim()
    .notEmpty()
    .withMessage('El nombre del doctor es requerido')
    .isLength({ min: 2 })
    .withMessage('El nombre del doctor debe tener al menos 2 caracteres'),
  
  body('appointmentDate')
    .notEmpty()
    .withMessage('La fecha de la cita es requerida')
    .isISO8601()
    .withMessage('La fecha debe ser una fecha válida'),
  
  body('reason')
    .trim()
    .notEmpty()
    .withMessage('El motivo de la cita es requerido')
    .isLength({ min: 5 })
    .withMessage('El motivo debe tener al menos 5 caracteres'),
  
  body('status')
    .optional()
    .isIn(['pendiente', 'confirmada', 'cancelada'])
    .withMessage('El estado debe ser: pendiente, confirmada o cancelada')
];

export const updateAppointmentValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('El ID debe ser un número entero positivo'),
  
  body('patientName')
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage('El nombre debe tener al menos 2 caracteres'),
  
  body('doctorName')
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage('El nombre del doctor debe tener al menos 2 caracteres'),
  
  body('appointmentDate')
    .optional()
    .isISO8601()
    .withMessage('La fecha debe ser una fecha válida'),
  
  body('reason')
    .optional()
    .trim()
    .isLength({ min: 5 })
    .withMessage('El motivo debe tener al menos 5 caracteres'),
  
  body('status')
    .optional()
    .isIn(['pendiente', 'confirmada', 'cancelada'])
    .withMessage('El estado debe ser: pendiente, confirmada o cancelada')
];

export const statusUpdateValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('El ID debe ser un número entero positivo'),
  
  body('status')
    .notEmpty()
    .withMessage('El estado es requerido')
    .isIn(['pendiente', 'confirmada', 'cancelada'])
    .withMessage('El estado debe ser: pendiente, confirmada o cancelada')
];

export const idParamValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('El ID debe ser un número entero positivo')
];

export function handleValidationErrors(req: Request, res: Response, next: NextFunction): void {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: 'path' in err ? err.path : 'body',
        message: err.msg
      }))
    });
    return;
  }
  next();
}
