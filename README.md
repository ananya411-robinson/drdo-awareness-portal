# DRDO Awareness Portal

## Overview

The DRDO  Awareness Portal is a full-stack web application developed to promote  awareness, education, and innovation practices. 
The application combines a React-based frontend with a high-performance C++ backend built using the WFX Web Framework.

---

## Technology Stack

### Frontend

- React.js
- Vite
- HTML5
- CSS3
- JavaScript (ES6+)

### Backend

- C++
- WFX Web Framework
- JSON APIs
- CMake Build System

### Security Testing

- Nmap
- Nikito
- Manual Security Assessment

### Development Environment

- Ubuntu Linux (Backend Development)
- macOS (Frontend Development)
- Git & GitHub

---

## Project Architecture

Frontend (React)
↓
REST API Communication
↓
WFX Backend (C++)
↓
Business Logic & Data Processing

---

## Features

### User Interface

- Modern responsive design
- Interactive navigation
- Mobile-friendly layout

### Backend Services

- REST API endpoints
- JSON-based communication
- Request handling and routing
- Modular architecture

### Security Features

- Input validation
- Route protection mechanisms
- Security testing against common vulnerabilities
- Secure API design practices

---

## Folder Structure

dr-web/

├── frontend/             # React frontend

├── src/                  # Backend source files

├── templates/            # WFX templates

├── public/               # Static assets

├── wfx.toml              # WFX configuration

├── CMakeLists.txt        # Build configuration

└── README.md

---

## Build and Run

### Backend

bash mkdir build cd build  cmake .. cmake --build .  ./dr-web 

### Frontend

bash cd frontend  npm install  npm run dev 

### Production Build

bash npm run build 

---

## Security Testing

The application was tested using industry-standard tools to identify potential vulnerabilities.

Tests performed include:

- Input Validation Testing
- Endpoint Verification
- Security Misconfiguration Checks
- Basic Penetration Testing

---

## Project Outcomes

- Successfully developed a full-stack cybersecurity awareness platform.
- Implemented a React frontend integrated with a WFX backend.
- Conducted security testing and validation.
- Demonstrated secure software development practices.
- Produced a deployable and maintainable web application.

---

## Future Enhancements

- User authentication and authorization.
- Cybersecurity quiz and assessment modules.
- Database integration.
- Administrative dashboard.
- Real-time threat intelligence feeds.
- Analytics and reporting system.

---

## Author

Ananya Robinson

Bachelor of Technology (IT)

DRDO Project Submission

2026
