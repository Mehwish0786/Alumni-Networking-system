# Vignan Alumni Networking System (IT Department)

A professional, full-stack Alumni Networking Portal specifically designed for the Vignan University IT Department. Built using the MERN stack (MongoDB, Express, React, Node.js) with real-time capabilities.

## Features

- **Role-Based Authentication**: Separate portals for Students, Alumni, Faculty, and Admins.
- **Admin Approval Workflow**: Alumni registrations require Admin verification before login.
- **Landing Page**: Modern hero section, university branding, and feature showcase.
- **Dashboards**: Custom-tailored dashboard for every role.
- **Admin Panel**: Statistics, user management, and alumni approval queue.
- **Responsive UI**: Fully mobile-responsive design using Tailwind CSS and Lucide React.
- **Real-time Chat**: Built with Socket.io for seamless networking (Infrastructure ready).

## Prerequisites

- **Node.js**: v16.x or higher
- **MongoDB**: Local installation or MongoDB Atlas URI
- **npm**: v8.x or higher

## Installation

1.  **Clone the project** and navigate to the root directory.
2.  **Install all dependencies** using the provided script:
    `npm run install-all`

## Configuration

### Backend Setup
Create a `.env` file in the `backend/` directory (or use the provided one):
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/vignan_alumni
    JWT_SECRET=vignan_secret_key_2024_it_dept

### Frontend Setup
Tailwind CSS and Axios are pre-configured to point to `localhost:5000`.

## Running the Application

From the **root directory**, run:
    npm run dev

This command uses `concurrently` to start both the Express server (port 5000) and the React development server (port 3000).

## Application Workflow

1.  **First User (Admin)**: 
    - Register an account selecting the 'Admin' role.
    - Admins are pre-approved in this prototype for setup convenience.
2.  **Alumni Registration**:
    - Alumni fill out details including Batch, Company, and LinkedIn.
    - After registering, they cannot login immediately.
3.  **Approval**:
    - Log in as the Admin.
    - Go to the Dashboard.
    - You will see the new Alumnus in the "Pending Approvals" list.
    - Click 'Approve'.
4.  **Alumni Login**:
    - The Alumnus can now successfully log in to their dashboard.

## Project Structure

- `backend/`: Express server, Mongoose models, and JWT authentication logic.
- `frontend/`: React source code, context providers, Tailwind theme, and UI components.
- `backend/models/`: Database schemas for Users, Events, Jobs, and Messages.
- `frontend/src/context/`: Auth state management.
- `frontend/src/pages/`: Role-specific dashboards and landing pages.

## Troubleshooting

- **MongoDB Connection**: Ensure your MongoDB service is running. If using Atlas, update the `MONGO_URI` in `backend/.env`.
- **Port Conflicts**: If port 3000 or 5000 is in use, change the `.env` port or the React `PORT` variable.
- **Dependency Issues**: Run `npm cache clean --force` and then `npm run install-all`.
