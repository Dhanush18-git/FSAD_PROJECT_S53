# Student Extracurricular Achievement Management System (EAMS)

A full-stack web platform for managing and tracking student extracurricular achievements, participations, and certificates.

## 🚀 Features

### Admin Panel
- **Comprehensive Dashboard:** Analytics and statistics of student activities.
- **Student Management:** Manage student profiles, view their achievements.
- **Achievement Tracking:** Review, approve/reject achievements, upload certificates.
- **Category Management:** Manage achievement categories dynamically.
- **Reports:** Generate and export PDF/CSV reports.
- **Activity Log:** Track administrative actions for security.

### Student Panel
- **Personal Dashboard:** Analytics on personal achievements.
- **Achievement Portfolio:** Beautiful, showcase-ready portfolio page.
- **Upload Proof:** Submit new achievements and upload certificates.
- **Profile Management:** Manage personal details and change passwords.

## 💻 Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS v3
- Context API (State Management)
- Axios
- Recharts (Charts/Analytics)
- React Router DOM

**Backend:**
- Node.js & Express.js
- Prisma ORM
- MySQL
- JWT Authentication
- Multer (File Uploads)
- Zod (Validation)
- PDFKit & json2csv (Reporting)

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v18+)
- MySQL Server

### 1. Database Setup
1. Open MySQL and create a database:
   ```sql
   CREATE DATABASE eams_db;
   ```

### 2. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure `.env`:
   Ensure your MySQL credentials are correct in `backend/.env`.
   ```env
   DATABASE_URL="mysql://root:Virat_18@localhost:3306/eams_db"
   ```
4. Run Migrations and Seed:
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```
5. Start Backend Server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start Frontend server:
   ```bash
   npm run dev
   ```

## 🔐 Default Credentials (from Seed)

**Admin:**
- Email: `admin@eams.com`
- Password: `admin123`

**Student:**
- Email: `rahul@eams.com`
- Password: `student123`
*(All default seeded students use `student123`)*

## 🐋 Docker Setup (Optional)
Run the entire stack using Docker Compose:
```bash
docker-compose up --build
```
