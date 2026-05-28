# Backend API Development Guide

> **FOR BACKEND DEVELOPER & THEIR CLAUDE AI**
>
> This is the starting point for building the A2Z Warehouse Management API. Read this document first before exploring other documentation.

---

## How to Use This Documentation

### Document Map

```
docs/information-architecture/
│
├── BACKEND-START-HERE.md        <-- YOU ARE HERE (Start Point)
│
├── api-overview.md              <-- Read 2nd: All endpoints, standards, phases
│
├── shared-data-models.md        <-- Read 3rd: All TypeScript interfaces/types
│
├── fulfillment-staff.md         <-- Reference: Staff role details
├── warehouse-manager.md         <-- Reference: Manager role details
├── super-admin.md               <-- Reference: Admin role details
│
└── templates/                   <-- COPY THESE TO YOUR PROJECT
    ├── backend-context.template.md      <-- Track your current state
    └── backend-task-tracker.template.md <-- Track all 90 tasks
```

### Reading Order

| Step | Document | What You'll Learn |
|------|----------|-------------------|
| 1 | `BACKEND-START-HERE.md` | Overview, workflow, context management |
| 2 | `api-overview.md` | All 80+ endpoints, HTTP standards, auth flow, DB schema |
| 3 | `shared-data-models.md` | All TypeScript interfaces to convert to backend models |
| 4 | Role docs (as needed) | Detailed request/response for specific features |

---

## Project Overview

### What We're Building
A Warehouse Management System API with:
- **3 User Roles**: Fulfillment Staff, Warehouse Manager, Super Admin
- **Core Modules**: Orders, Inventory, HRMS, Devices, Reports
- **Authentication**: JWT-based with role in login response

### Tech Stack (Recommended)
- **API**: Node.js (Express/Fastify) or Python (FastAPI)
- **Database**: PostgreSQL
- **Auth**: JWT with refresh tokens
- **Cache**: Redis (optional)

---

## IMPORTANT: Context & Task Tracking

> **To avoid losing progress if Claude session stops, create and maintain these two files.**
>
> **Template files are provided in the `templates/` folder. Copy them to your backend project root.**

### 1. Copy: `templates/backend-context.template.md` → `backend-context.md`

This file stores the current state of your backend development. Update it after each significant change.

**What it tracks:**
- Current phase and progress
- Files created/modified
- Endpoints implemented
- Database tables created
- Current work in progress
- Notes for next session

**Location**: Copy to your backend project root as `backend-context.md`

### 2. Copy: `templates/backend-task-tracker.template.md` → `backend-task-tracker.md`

This file tracks all 90 tasks across the 4 implementation phases with checkboxes.

**What it tracks:**
- All database tables to create
- All endpoints to implement
- Progress percentage per phase
- Completion log

**Location**: Copy to your backend project root as `backend-task-tracker.md`

---

## How to Resume After Claude Stops

When starting a new Claude session, use this prompt:

```
I'm building the A2Z Warehouse Management API. Please read these files to understand the context:

1. First read: docs/information-architecture/BACKEND-START-HERE.md
2. Then read my context: backend-context.md
3. Then read my task tracker: backend-task-tracker.md

Based on these, help me continue from where I left off.
```

---

## Implementation Phases

### Phase 1: Core (MVP) - Start Here!
**Goal**: Basic auth and CRUD operations

| Priority | Task | Reference Document |
|----------|------|-------------------|
| 1.1 | Database setup (users, orders, inventory tables) | `api-overview.md` → Database Schema |
| 1.2 | Auth endpoints (login returns role!) | `shared-data-models.md` → Authentication |
| 1.3 | Orders CRUD | `api-overview.md` → Orders endpoints |
| 1.4 | Inventory read endpoints | `shared-data-models.md` → InventoryItem |

**Key Point**: Login response MUST include `role` field. Frontend depends on this!

### Phase 2: Operations
**Goal**: Order workflow and daily operations

| Priority | Task | Reference Document |
|----------|------|-------------------|
| 2.1 | Order status workflow (pick, pack, ready) | `fulfillment-staff.md` → Order Workflow |
| 2.2 | Inventory adjustments | `warehouse-manager.md` → Inventory |
| 2.3 | HRMS attendance & leave | `shared-data-models.md` → HRMS Domain |
| 2.4 | Dashboard data endpoints | `warehouse-manager.md` → Dashboard |

### Phase 3: Management
**Goal**: Manager features and reporting

| Priority | Task | Reference Document |
|----------|------|-------------------|
| 3.1 | Team management endpoints | `warehouse-manager.md` → HRMS Page |
| 3.2 | Reports generation | `warehouse-manager.md` → Reports Page |
| 3.3 | Device management | `warehouse-manager.md` → Device Management |
| 3.4 | Order assignment & bulk operations | `warehouse-manager.md` → Manager Dashboard |

### Phase 4: Administration
**Goal**: Admin features and system config

| Priority | Task | Reference Document |
|----------|------|-------------------|
| 4.1 | User management CRUD | `super-admin.md` → User Management |
| 4.2 | SLA configuration | `super-admin.md` → SLA Compliance |
| 4.3 | Merchant management | `super-admin.md` → Merchant Management |
| 4.4 | Audit logs & system config | `super-admin.md` → Configuration Pages |

---

## Quick Reference: Where to Find What

| Need To Know | Go To Document | Section |
|--------------|----------------|---------|
| Login/Auth structure | `shared-data-models.md` | Authentication |
| All endpoints list | `api-overview.md` | Complete API Endpoint List |
| HTTP status codes | `api-overview.md` | HTTP Status Codes |
| Error response format | `api-overview.md` | Standard Response Wrappers |
| Order data model | `shared-data-models.md` | Order Domain |
| Inventory data model | `shared-data-models.md` | Inventory Domain |
| User/Employee model | `shared-data-models.md` | User & Employee Domain |
| HRMS models | `shared-data-models.md` | HRMS Domain |
| Staff-specific endpoints | `fulfillment-staff.md` | API Endpoints Required |
| Manager-specific endpoints | `warehouse-manager.md` | API Endpoints Required |
| Admin-specific endpoints | `super-admin.md` | API Endpoints Required |
| Database tables | `api-overview.md` | Database Schema Suggestions |
| Role-based access | `api-overview.md` | Endpoint Access Matrix |

---

## Critical Implementation Notes

### 1. Authentication - Role in Response
```javascript
// Login response MUST include role
{
  "data": {
    "user": {
      "id": "user_123",
      "email": "john@example.com",
      "role": "fulfillment-staff",  // <-- CRITICAL!
      "warehouseId": "wh_001"
    },
    "tokens": {
      "accessToken": "eyJ...",
      "refreshToken": "eyJ...",
      "expiresIn": 3600
    }
  }
}
```

### 2. Role-Based Data Filtering
- **Fulfillment Staff**: Only see orders assigned to them
- **Warehouse Manager**: See all orders in their warehouse
- **Super Admin**: See all orders across all warehouses

### 3. Consistent Response Format
```javascript
// Success (single item)
{ "data": { ... } }

// Success (list)
{ "data": [...], "pagination": { page, pageSize, totalItems, totalPages } }

// Error
{ "error": { "code": "...", "message": "...", "details": {...} } }
```

### 4. Required Middleware
- JWT validation on all protected routes
- Role check middleware for admin routes
- Warehouse scope middleware for manager routes

---

## Checklist Before Starting

- [ ] Read `api-overview.md` completely
- [ ] Read `shared-data-models.md` Authentication section
- [ ] Copy `templates/backend-context.template.md` to your project as `backend-context.md`
- [ ] Copy `templates/backend-task-tracker.template.md` to your project as `backend-task-tracker.md`
- [ ] Set up database with initial tables (users, orders, inventory)
- [ ] Implement login endpoint with role in response
- [ ] Test login returns correct role

---

## Getting Help

When asking Claude for help, be specific:

**Good prompt:**
```
I'm implementing POST /api/orders/:id/assign endpoint.
Please read warehouse-manager.md section "Assign Order Dialog"
for the request/response format. Help me implement this.
```

**Bad prompt:**
```
Help me build the order assignment feature.
```

---

## Summary

1. **Start** with this document
2. **Read** `api-overview.md` and `shared-data-models.md`
3. **Create** `backend-context.md` and `backend-task-tracker.md`
4. **Implement** Phase 1 first (Auth + CRUD)
5. **Update** context files after each work session
6. **Reference** role docs for specific feature details

Good luck with the implementation! 🚀
