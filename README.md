# DRDO Awareness Portal (Internship Project)

A full stack web application I built during my internship at DRDO. The site shares information about DRDO's divisions and innovations. The frontend is written in React and the backend in C++20 using the WFX web framework. I also ran security tests on the application.

This is an educational project and not an official DRDO website.

## Backend

* REST API in C++ on WFX, split into routes, middleware, services, models and utils
* Token based login, logout and `me` endpoints. Protected routes check the `Authorization: Bearer <token>` header in a middleware
* Middleware for CORS, request logging, error handling and security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`)
* User management: list, search, create and delete
* Dashboard and statistics endpoints, and paginated search
* Health check endpoints
* Test routes that return 200, 401, 500 or force a crash, used to check error handling

## Frontend

React app with Home, About, Divisions, Innovations, Login, Dashboard, Users and 404 pages, plus a chat assistant that uses the Gemini API.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS |
| Backend | C++20, WFX, libcurl |
| Build | CMake |
| Security testing | Nmap, Nikto, manual testing |
| Development | Ubuntu (backend), macOS (frontend) |

## Architecture

```
React frontend
      |
      | REST / JSON
      v
WFX C++ backend
  middleware: CORS, logger, security headers, auth, error handler
  routes:     auth, users, dashboard, stats, search, health
  services:   auth, health, HTTP client
      |
      v
Data layer (mock data in this version)
```

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | Log in and get a token |
| POST | `/api/auth/logout` | Log out |
| GET | `/api/auth/me` | Current user, needs a token |
| GET | `/api/dashboard` | Dashboard data |
| GET | `/api/dashboard/stats` | Dashboard statistics |
| GET | `/api/stats` | Overall statistics |
| GET | `/api/users` | List users |
| GET | `/api/users/search/<query>` | Search users |
| POST | `/api/users` | Create a user |
| POST | `/api/users/delete` | Delete a user |
| GET | `/api/search/<query>/<page>` | Paginated search |
| GET | `/health` | Health check |
| GET | `/api/system/ping` | Ping |

## Folder structure

```
drdo-awareness-portal/
├── frontend/         React + Vite app
├── src/              C++ backend
│   ├── api/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── models/
│   ├── utils/
│   └── main.cpp
├── templates/        WFX templates
├── public/           static files
├── wfx.toml          WFX configuration
└── CMakeLists.txt
```

## Build and run

Backend:

```bash
mkdir build && cd build
cmake ..
cmake --build .
./dr-web
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Production build of the frontend:

```bash
cd frontend
npm run build
```

## Security testing

* Nmap for port and service discovery
* Nikto for web server misconfigurations and known issues
* Manual checks for input validation, endpoint access and configuration problems

## Next steps

* Replace mock data with a database
* Generate tokens with a cryptographically secure random source and add expiry
* HTTPS with HSTS, and rate limiting on login
* Automated unit and integration tests

## Related

[drdo-awareness-portal-frontend](https://github.com/ananya411-robinson/drdo-awareness-portal-frontend) is the standalone public site, live at https://drdo-frontend-gold.vercel.app
