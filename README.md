# Studen_information_system
This is a student information system


# Apex Academy - Campus Management System

A comprehensive academic management platform for managing students, faculty, attendance, and results.

## Features

- **Role-Based Access**: Admin, Faculty, and Student portals
- **Student Management**: Complete student records and enrollment
- **Attendance Tracking**: Daily attendance with automated alerts
- **Results & Grades**: Exam marks entry and GPA calculation
- **Department & Course Management**: Organize academic structure
- **Notifications**: System announcements and alerts

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context API
- **Charts**: Recharts
- **Icons**: Lucide React

## Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd student-management-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:5000/api
```

4. **Run development server**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
```

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@apexuniversity.edu | Admin@123 |
| Faculty | faculty@apexuniversity.edu | Faculty@123 |
| Student | student@apexuniversity.edu | Student@123 |

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # React Context providers
├── pages/          # Page components
├── services/       # API service layer
├── types/          # TypeScript type definitions
└── utils/          # Utility functions
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter

## Author

Made by **Uttam Maji**

