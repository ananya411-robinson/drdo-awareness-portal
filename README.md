# DRDO Awareness Portal — Internship Project

A full-stack web application built during my internship at **DRDO**. It promotes awareness of DRDO's work, divisions, and innovations. The project pairs a **React** frontend with a high-performance **C++20 backend** built on the **WFX web framework**, and includes security hardening and vulnerability testing.

> Educational internship project. Not an official DRDO website.

---

## Highlights

- **C++ REST backend** on WFX, organised into routes, middleware, services, models, and utils.
- **Token-based authentication** — login, logout, and `me` endpoints, plus a middleware that checks the `Authorization: Bearer <token>` header on protected routes.
- **Security middleware** — CORS, request logging, centralised error handling, and security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **User management API** — list, search, create, and delete users.
- **Dashboard and stats APIs**, plus paginated search (`/api/search/<query>/<page>`).
- **Health checks** — `/health` and `/api/system/ping`.
- **Error-path testing routes** that deliberately return 200, 401, 500, or crash, to check that errors are handled gracefully.
- **Security testing** with Nmap and Nikto, plus a manual assessment.
- **React frontend** — Home, About, Divisions, Innovations, Login, Dashboard, Users, and 404 pages, and an AI assistant powered by Gemini.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS, JavaScript (ES6+) |
| Backend | C++20, WFX Web Framework, JSON APIs, libcurl |
| Build | CMake |
| Security testing | Nmap, Nikto, manual assessment |
| Environment | Ubuntu Linux (backend), macOS (frontend), Git & GitHub |

---

## Architecture

```
React frontend (Vite)
        │  REST / JSON
        ▼
WFX C++ backend
  ├── Middleware: CORS → Logger → Security headers → Auth (Bearer) → Error handler
  ├── Routes:     auth, users, dashboard, stats, search, health
  └── Services:   auth, health, HTTP client (libcurl)
        │
        ▼
Business logic & data layer (mock data in this version)
```

---

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Log in and receive a token |
| POST | `/api/auth/logout` | Invalidate the session |
| GET | `/api/auth/me` | Current user (requires token) |
| GET | `/api/dashboard`, `/api/dashboard/stats` | Dashboard data |
| GET | `/api/stats` | Aggregate statistics |
| GET | `/api/users` | List users |
| GET | `/api/users/search/<query>` | Search users |
| POST | `/api/users` | Create user |
| POST | `/api/users/delete` | Delete user |
| GET | `/api/search/<query>/<page>` | Paginated search |
| GET | `/health`, `/api/system/ping` | Health checks |

---

## Folder Structure

```
drdo-internship/
├── frontend/          # React + Vite app
│   └── src/ (pages, components, router, services, utils)
├── src/               # C++ backend
│   ├── api/           # auth, health, system endpoints
│   ├── middleware/    # auth, cors, logger, error, security headers
│   ├── routes/        # users, dashboard, search, stats, auth, test routes
│   ├── services/      # auth, health, http_client
│   ├── models/        # user model
│   ├── utils/         # JSON, token, api_response helpers
│   └── main.cpp
├── templates/         # WFX templates
├── public/            # Static assets
├── wfx.toml           # WFX configuration
└── CMakeLists.txt     # Build configuration (C++20)
```

---

## Build and Run

### Backend

```bash
mkdir build && cd build
cmake ..
cmake --build .
./dr-web
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Production build (frontend)

```bash
cd frontend
npm run build
```

---

## Security Testing

The application was tested with industry-standard tools to find potential vulnerabilities:

- **Nmap** — port and service discovery
- **Nikto** — web server misconfiguration and known-vulnerability scan
- **Manual testing** — input validation, endpoint verification, security misconfiguration checks, basic penetration testing

---

## Future Enhancements

- Replace mock data with a real database
- Generate tokens with a cryptographically secure random source and add expiry
- HTTPS with HSTS, plus rate limiting on the login endpoint
- Automated unit and integration tests
- Cybersecurity quiz and assessment modules

---

## Related

- **[drdo-frontend](https://github.com/ananya411-robinson/drdo-frontend)** — standalone public showcase site, live at https://drdo-frontend-gold.vercel.app

---

## Author

[ananya411-robinson](https://github.com/ananya411-robinson)
