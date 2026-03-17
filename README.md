# Vignan Alumni Networking System (IT Department)

A professional, full-stack Alumni Networking Portal specifically designed for the Vignan University IT Department. Built using a modern stack for high performance and zero-setup deployment.

## 🚀 Tech Stack

- **Frontend**: React.js with Tailwind CSS
- **Backend**: Node.js & Express
- **Database**: SQLite3 (Local file-based persistence)
- **ORM**: Sequelize
- **Real-time**: Socket.io for Live Chat
- **Icons**: Lucide React

## ✨ Key Features

- **Role-Based Authentication**: Custom portals for Students, Alumni, Faculty, and Admins.
- **Persistent Storage**: Uses SQLite3, ensuring data remains even after server restarts.
- **Admin Approval Workflow**: Alumni registrations require manual Admin verification.
- **Dynamic Dashboards**: Role-specific metrics and tools for every user type.
- **Real-time Chat**: Interaction between Students, Alumni, and Faculty with unread notification badges.
- **Job & Event Management**: Department-wide listings for career growth.

## 📋 Prerequisites

- **Node.js**: v18.x or higher
- **npm**: v9.x or higher
- *(No database installation required! SQLite is bundled with the code)*

## 🛠️ Installation & Setup

1. **Clone the repository** and navigate to the project folder.
2. **Install dependencies** for both backend and frontend:
   ```bash
   # From the root directory
   npm run install-all
   ```
3. **Environment Setup**:
   A `.env` file is located in the `backend/` directory. It is pre-configured for local testing:
   ```env
   PORT=5000
   JWT_SECRET=vignan_secret_key_2024_it_dept
   NODE_ENV=development
   ```

## 🚀 Running the Application

From the **root directory**, simply run:
```bash
npm run dev
```
*This starts the backend on port 5000 and the frontend on port 3000 simultaneously.*

---

## 🧪 Testing the Application

### 1. Registration & Login Flow
| Role | ID Format | Login Status |
|---|---|---|
| **Student** | Reg No (e.g., 21IT001) | Immediate access after registration |
| **Faculty** | Faculty ID (e.g., FAC101) | Immediate access after registration |
| **Admin** | Admin ID (e.g., ADM001) | Immediate access after registration |
| **Alumni** | Reg No (e.g., 17IT089) | **Blocked** until approved by Admin |

### 2. Admin Approval Process
1. Register as an **Admin** and log in.
2. Register as an **Alumni**. You will see a message: *"Pending Admin Approval"*.
3. Go back to the **Admin Dashboard**.
4. Locate the **Pending Approvals** section and click **Approve**.
5. The Alumnus can now successfully log in.

### 3. Real-time Chat
1. Open the app in two different browser windows.
2. Log in with two different accounts (e.g., one Student, one Alumni).
3. Search for the other user in the **Directory**.
4. Send a message — notifications will appear in real-time!

---

## 🏗️ Production-Level Testing Checklist

To ensure the system is ready for real-world use, verify these critical points:

- [ ] **Data Persistence Audit**: Register a user → Stop the backend server → Start it again. Verify you can still log in without re-registering.
- [ ] **Database File Verification**: Check that `backend/database.sqlite` appears and grows in size as you add more users/messages.
- [ ] **Role Isolation**: Log in as a **Student** and try to manually enter `http://localhost:3000/dashboard/admin` in the browser. The system must protect the route and deny access.
- [ ] **Session Persistence**: Log in → Refresh the page → Close the browser tab → Re-open it. You should remain logged in (handled by local storage + JWT).
- [ ] **Constraint Testing**: Attempt to register two different users with the same **Email** or **Registration Number**. The system should block the second attempt with a "User already exists" error.
- [ ] **Concurrency Test**: Open 3+ browser windows with different roles active. Test if messages sent from one appear instantly on others without lag or missed notifications.
- [ ] **Pagination Stability**: Post more than 10 Jobs. Verify that "Load More" or pagination controls appear and correctly fetch the next set of data from SQLite.

---

## 📂 Project Structure

- `backend/config/db.js`: Database connection using Sequelize & SQLite.
- `backend/models/`: Sequelize models (`User`, `Job`, `Event`, `Message`).
- `backend/database.sqlite`: The physical database file (Permanent storage).
- `frontend/src/context/`: Auth state management.
- `frontend/src/pages/`: Role-specific dashboards and landing pages.

## ❓ Troubleshooting

- **Data Reset**: If you wish to wipe the database and start fresh, simply delete the `backend/database.sqlite` file and restart the server.
- **Port Conflict**: If port 3000 or 5000 is busy, change the `PORT` in `backend/.env`.
- **Chat Not Working**: Ensure the backend server is running; Socket.io requires an active server connection.

---
© 2024 Vignan IT Department Alumni Portal
