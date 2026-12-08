<div align="center">

# 🏥 MediQueue UI — Hospital OPD Queue & Appointment Portal

**Real-Time Outpatient Department (OPD) Queue Management & Appointment Booking Interface**

[![Angular](https://img.shields.io/badge/Angular-19-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![RxJS](https://img.shields.io/badge/RxJS-Reactive_Polling-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)

*Frontend client for the [MediQueue Spring Boot Backend](https://github.com/Malinda-Rathnayaka/mediqueue) featuring Role-Based Access Control (RBAC), JWT authentication, and live Redis queue synchronization.*

</div>

---

## ✨ Core Capabilities

| Role | Portal Route | Key Functionalities |
| :--- | :--- | :--- |
| **Patient** | `/patient/dashboard` | Search doctors by specialization, book sequential OPD tokens, cancel appointments, and monitor live `Now Serving` tokens via 5-second RxJS polling. |
| **Doctor** | `/doctor/dashboard` | Schedule consultation sessions with patient capacity limits and advance the live OPD queue (`Call Next Token`) synced directly with Redis. |
| **Admin** | `/admin/dashboard` | Select registered `DOCTOR` accounts via live dropdown (`GET /api/v1/users/doctors`) to assign specializations, SLMC registration numbers, and consultation fees. |

---

## 🏗️ System Architecture

```text
┌───────────────────────────────────────────────────────────┐
│               Angular 19 Frontend (Port 4200)             │
│   Standalone Components • Tailwind CSS • JWT Interceptor  │
└─────────────────────────────┬─────────────────────────────┘
                              │ HTTP REST + Bearer JWT
                              │ (5s RxJS Live Queue Sync)
                              ▼
┌───────────────────────────────────────────────────────────┐
│              Spring Boot 3 Backend (Port 8080)            │
│       Spring Security • RBAC • RESTful API Controllers    │
└──────────────┬─────────────────────────────┬──────────────┘
               │                             │
               ▼                             ▼
┌────────────────────────────┐ ┌────────────────────────────┐
│     MySQL 8 (Port 3307)    │ │    Redis Cache (6379)      │
│  Persistent Users, Doctors │ │  Real-Time Serving Queue   │
│  & Appointment Records     │ │  Token State               │
└────────────────────────────┘ └────────────────────────────┘
```

---

## 🛡️ Security & State Highlights

- **Functional JWT Interceptor (`jwt.interceptor.ts`):** Automatically injects `Authorization: Bearer <token>` headers on outgoing requests and redirects expired `401` sessions to `/login`.
- **Role-Based Route Guards (`auth.guard.ts`):** Protects `/patient`, `/doctor`, and `/admin` routes against unauthorized cross-role access.
- **Public Registration Restriction:** Enforces `PATIENT` and `DOCTOR` role selection during self-registration while reserving `ADMIN` accounts for backend `DataSeeder` provisioning.
- **Live Redis Queue Polling:** Patient dashboards silently poll `currentServingToken` every 5 seconds with automatic subscription cleanup on component destruction (`ngOnDestroy`).

---

## 📁 Project Structure

```text
src/app/
├── core/
│   ├── guards/          # Role-based CanActivateFn route protection
│   ├── interceptors/    # Functional JWT & 401 session interceptor
│   ├── models/          # TypeScript DTO interfaces (Doctor, Schedule, Appointment)
│   └── services/        # Auth, Doctor, and Appointment HTTP services
├── features/
│   ├── auth/            # Login & Role-Restricted Registration views
│   ├── patient/         # Patient OPD Dashboard & Live Queue Tracker
│   ├── doctor/          # Doctor Session Scheduler & Live Queue Console
│   └── admin/           # Admin Doctor Profile Assignment & Directory
└── shared/
    └── navbar/          # Dynamic role-aware navigation header
```

---

## 🚀 Local Setup & Installation

### Prerequisites
- **Node.js** `v20+` (or `v22+`) & **npm**
- **Angular CLI** (`npm install -g @angular/cli`)
- Running **MediQueue Spring Boot Backend** at `http://localhost:8080` (with Docker MySQL on `3307` and Redis on `6379`)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone [https://github.com/Malinda-Rathnayaka/mediqueue-ui.git](https://github.com/Malinda-Rathnayaka/mediqueue-ui.git)
   cd mediqueue-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:4200`

---

## 🔗 Related Repository
- **Backend Service:** [Malinda-Rathnayaka/mediqueue](https://github.com/Malinda-Rathnayaka/mediqueue)

---

<div align="center">
  Developed by <strong>Malinda Rathnayaka</strong> • <a href="https://github.com/Malinda-Rathnayaka">@Malinda-Rathnayaka</a>
</div>