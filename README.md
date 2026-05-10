# Fantom Marine - Operations & Compliance System

A full-stack web application designed for maritime organizations to seamlessly manage ship maintenance activities, safety drills, crew participation, and overall fleet compliance.

## 🚀 Tech Stack

**Frontend:**
- React (with TypeScript)
- Vite (Build Tool)
- Tailwind CSS v4 (Styling)
- Zustand (State Management)
- React Router v6 (Navigation)
- Recharts (Data Visualization)
- Lucide React (Icons)
- Axios (API Client)

**Backend:**
- Node.js
- AdonisJS 6 (MVC Framework)
- Lucid ORM (Database ORM)
- MySQL (Database)
- Docker (for MySQL instance)

---

## ✨ Core Features

1. **Compliance Dashboard:**
   - Real-time aggregation of compliance statistics.
   - Dynamic calculations incorporating current month activities and past-due carryovers.
   - Fleet overview with risk indicators (overdue tasks and missed drills).
   - Visual charts powered by Recharts.

2. **Ship Maintenance Module:**
   - Admins can create and assign maintenance tasks to specific ships and crew members.
   - Crew members can view assigned tasks and update statuses (`PENDING` -> `IN_PROGRESS` -> `COMPLETED`).
   - Automated overdue flagging based on due dates.

3. **Safety Drill Management:**
   - Admins can schedule safety drills and assign them to specific ships in the fleet.
   - Individual crew members can mark their attendance.
   - Automatic assignment completion and compliance rate adjustments upon attendance.

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed on your machine:
- **Node.js** (v20+ recommended)
- **npm** (Node Package Manager)
- **Docker & Docker Compose** (for running the local MySQL database)

---

## ⚙️ Installation & Setup

### 1. Clone the repository and setup the Database
The project includes a `docker-compose.yml` file to quickly spin up a MySQL instance.

```bash
# Start the MySQL database container
docker compose up -d
```
*(Note: The database runs on port `3307` locally to avoid conflicts with existing MySQL installations).*

### 2. Backend Setup (AdonisJS)

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Run database migrations to create the schema
node ace migration:run

# Seed the database with initial ships, admins, and crew members
node ace db:seed
```

### 3. Frontend Setup (React/Vite)

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install
```

---

## 🏃‍♂️ Running the Application

You will need to run both the backend and frontend development servers concurrently.

**Start the Backend:**
```bash
cd backend
npm run dev
```
*The API will start on `http://localhost:3334`.*

**Start the Frontend:**
```bash
cd frontend
npm run dev
```
*The React application will start on `http://localhost:5173`.*

---

## 🔑 Default Test Credentials

The database seeder automatically creates the following demo accounts you can use to test the system:

**System Administrator (Full Access):**
- **Email:** `admin@maritime.com`
- **Password:** `password123`

**Crew Member (Ship-Specific Access):**
- **Email:** `john.doe@crew.com`
- **Password:** `password123`
