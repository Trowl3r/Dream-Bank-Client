## Dream Bank
This Project is a Demo of a Bank application WIP I wrote. 

## Technologies used in Frontend
- shadcn / tailwind for styling
- i18n for internationalization
- react hook form for easier work with hooks 
- tanstack router for file based routing 
- react/tanstack query for querying data from backend
- zod for data validation
- biomejs for linting 
- orval to generate backend API calls with axios from OpenAPI Spec


## Status
Authentication and Authorization aswsell as a dashboard of a logged in user is fully implemented. The JWT comes via backend, 
and in the Backend the OpenAPI Specification was also already implemented, and generated here. The Backend is still not 
implemented, since for this Project so far a dummy backend without databases etc were being used. The Backend should be 
implemented in Springboot and will be made public as soon as it matches the version of the frontend in terms of features. 

## Roadmap
# Banking App MVP – Development Roadmap

This roadmap outlines the current development progress and upcoming milestones for the **Banking App MVP**. Completed items are marked as done.

---

# 1. Project Setup

- [x] Initialize React project  
  - React project created using Vite / Create React App  
  - Installed core dependencies:
    - `@tanstack/react-router`
    - `@tanstack/react-query`
    - `axios`
    - TailwindCSS or Material UI
  - Project structure established:

```
src/
  api/
  components/
    ui/
    layout/
    dashboard/
    account/
  pages/
  routes/
  hooks/
  context/
```

- [x] React Query DevTools configured

- [x] Initialize Express mock server (temporary backend for frontend development)  
  - Basic API endpoints implemented:
    - `POST /api/auth/register`
    - `POST /api/auth/login`
    - `GET /api/accounts`
    - `GET /api/accounts/:id`
    - `GET /api/transactions`
    - `POST /api/accounts/:id/transfer`
  - Static JSON / in-memory data storage
  - CORS enabled for frontend
  - Basic request logging

---

# 2. Authentication

- [x] Login page  
  - Email + password form  
  - Calls `/api/auth/login`  
  - Mock JWT returned and stored in context/localStorage

- [x] Registration page  
  - Name, email, password form  
  - Calls `/api/auth/register`  
  - Redirects to dashboard on success

- [x] Authentication context / provider  
  - Stores authenticated user and token  
  - Protects private routes
  - Redirects unauthenticated users to login

- [ ] Authentication tests  
  - Login flow tests  
  - Registration flow tests  
  - Protected route behavior tests

---

# 3. Global Layout

- [x] Global application layout  
  - Navbar (Dashboard, Profile, Logout)
  - Responsive content container
  - Layout shared across all pages

---

# 4. Dashboard

- [x] Dashboard page  
  - Displays user accounts with balances  
  - Accounts link to individual account pages

- [x] Fetch accounts with React Query  
  - `GET /api/accounts`
  - Loading states implemented
  - Error handling implemented

- [x] Total balance card  
  - Aggregates balances from all accounts
  - Displayed prominently on dashboard

- [ ] Dashboard tests  
  - Account fetching tests  
  - Loading and error state tests  
  - UI snapshot tests

---

# 5. Account Detail Page

- [ ] Account detail page  
  - Displays account information
  - Shows associated transactions

- [ ] Transaction fetching  
  - `GET /api/transactions?accountId=:id`
  - Table view with:
    - date
    - type
    - amount
    - description

- [ ] Transfer money form  
  - Fields:
    - destination account
    - amount
    - description
  - Calls `POST /api/accounts/:id/transfer`
  - Optimistic UI updates using React Query

- [ ] Account detail tests  
  - Transaction fetching tests  
  - Transfer form tests  
  - Optimistic update behavior

---

# 6. Mock Server Enhancements (Express)

- [ ] Dynamic transfer handling  
  - Update balances in memory
  - Create transaction records
  - Return updated account balances

- [ ] Transaction filtering  
  - Support query parameters:
    - `type`
    - `dateFrom`
    - `dateTo`

- [ ] Mock server tests  
  - Endpoint tests
  - Transfer behavior tests
  - Edge case handling (e.g., insufficient balance)

---

# 7. UI / UX Improvements

- [ ] Toast / notification system  
  - Success and error feedback for user actions

- [ ] Loading and error states  
  - Skeleton loaders for cards and tables
  - Improved error messaging for API failures

- [ ] Styling tests  
  - Snapshot tests for UI components
  - Basic responsiveness checks

---

# 8. Spring Boot Backend (Replacing the Mock Server)

- [ ] Initialize Spring Boot project  
  - Spring Boot REST API
  - Gradle or Maven build setup
  - Standard layered architecture:
    - controller
    - service
    - repository
    - model/entity

- [ ] Database integration  
  - PostgreSQL or MySQL
  - JPA / Hibernate configuration
  - Database migrations (Flyway or Liquibase)

- [ ] Authentication & authorization  
  - Spring Security
  - JWT-based authentication
  - Secure protected endpoints

- [ ] Implement core domain models  
  - User
  - Account
  - Transaction

- [ ] Implement REST endpoints  
  - `POST /auth/register`
  - `POST /auth/login`
  - `GET /accounts`
  - `GET /accounts/{id}`
  - `GET /transactions`
  - `POST /accounts/{id}/transfer`

- [ ] Business logic  
  - Balance validation
  - Transaction creation
  - Atomic transfers

- [ ] Backend tests  
  - Unit tests (service layer)
  - Integration tests (controllers)
  - Repository tests

- [ ] Replace Express mock server with Spring Boot backend

---

# 9. Documentation & Workflow

- [ ] Project README improvements  
  - Project overview
  - Tech stack
  - Setup instructions
  - Screenshots

- [ ] Git workflow  
  - Feature-based branching
  - Structured commit history

- [ ] Deployment  
  - Frontend deployment (e.g. Vercel / Netlify)  
  - Backend deployment (e.g. Docker / cloud service)

- [ ] End-to-end testing  
  - Full flow tests (login → dashboard → transfer)  
  - Using Cypress or Playwright

---

# 10. Docker / Development Environment

- [ ] Frontend Docker setup  
  - Dockerfile for development and build

- [ ] Backend Docker setup  
  - Dockerfile for Spring Boot application

- [ ] Database container  
  - PostgreSQL container for development

- [ ] Docker Compose configuration  
  - Run frontend + backend + database with one command

- [ ] Containerized development testing  
  - Ensure hot reload works
  - Verify API communication between containers