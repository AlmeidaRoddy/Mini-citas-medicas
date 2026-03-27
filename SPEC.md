# Medical Appointments Management System - Specification

## Project Overview
- **Project Name**: Medical Appointments Manager
- **Type**: Full Stack Web Application (REST API + React Frontend)
- **Core Functionality**: Manage medical appointments with CRUD operations, status tracking, and responsive UI
- **Target Users**: Medical staff, clinic administrators

## Technology Stack
### Backend
- Node.js + Express + TypeScript
- SQLite with better-sqlite3
- Express Validator for input validation

### Frontend
- React 18 + TypeScript
- React Router v6
- Axios for HTTP requests
- Vite as build tool

## UI/UX Specification

### Color Palette
- **Primary**: #0ea5e9 (Sky Blue)
- **Secondary**: #1e293b (Slate Dark)
- **Accent**: #10b981 (Emerald Green)
- **Background**: #f8fafc (Light Gray)
- **Surface**: #ffffff (White)
- **Error**: #ef4444 (Red)
- **Warning**: #f59e0b (Amber)
- **Text Primary**: #0f172a
- **Text Secondary**: #64748b

### Typography
- **Font Family**: "Inter", system-ui, sans-serif
- **Headings**: 700 weight
- **Body**: 400 weight, 16px base
- **Small**: 14px

### Layout
- Responsive grid: 1 column mobile, 2 tablet, 3 desktop
- Card-based design with subtle shadows
- Max-width container: 1200px

### Components
- **AppointmentCard**: Shows appointment summary with status badge
- **AppointmentForm**: Modal form for create/edit
- **StatusBadge**: Colored badge based on status
- **Toast**: Notification component for feedback
- **LoadingSpinner**: Spinner during async operations
- **ConfirmDialog**: Confirmation modal for delete

### Animations
- Fade-in for modals
- Slide-in for toasts
- Hover scale on cards
- Button press feedback

## Data Model

### Appointment
```typescript
{
  id: number;
  patientName: string;
  doctorName: string;
  appointmentDate: string; // ISO date
  reason: string;
  status: "pendiente" | "confirmada" | "cancelada";
  createdAt: string; // ISO datetime
}
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/appointments | List all appointments |
| GET | /api/appointments/:id | Get single appointment |
| POST | /api/appointments | Create appointment |
| PUT | /api/appointments/:id | Update appointment |
| PATCH | /api/appointments/:id/status | Update status only |
| DELETE | /api/appointments/:id | Delete appointment |

## Validation Rules (Backend)
- patientName: required, min 2 chars
- doctorName: required, min 2 chars
- appointmentDate: required, valid date
- reason: required, min 5 chars
- status: optional, enum ["pendiente", "confirmada", "cancelada"]

## Acceptance Criteria
1. ✅ Backend runs on port 3001
2. ✅ Frontend runs on port 5173
3. ✅ All CRUD endpoints work correctly
4. ✅ Input validation returns 400 on invalid data
5. ✅ Frontend displays all appointments
6. ✅ Create form validates and submits
7. ✅ Status can be changed via buttons
8. ✅ Delete shows confirmation
9. ✅ Loading states shown during API calls
10. ✅ Toast notifications for success/error feedback
