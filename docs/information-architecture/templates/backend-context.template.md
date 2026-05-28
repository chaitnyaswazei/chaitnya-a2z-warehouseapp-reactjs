# Backend Development Context

> **INSTRUCTIONS**: Copy this file to your backend project root as `backend-context.md` and update it after each work session. This helps Claude resume from where you left off.

---

## Last Updated
[DATE & TIME - e.g., 2024-12-10 3:30 PM]

## Developer
[Your Name]

## Current Phase
[ ] Phase 1: Core (MVP)
[ ] Phase 2: Operations
[ ] Phase 3: Management
[ ] Phase 4: Administration

## Tech Stack Used
- **Language**: [Node.js / Python / Go / etc.]
- **Framework**: [Express / Fastify / FastAPI / etc.]
- **Database**: [PostgreSQL / MySQL / MongoDB]
- **ORM**: [Prisma / Sequelize / TypeORM / SQLAlchemy / etc.]
- **Auth**: [JWT / Passport / etc.]

## Project Structure
```
backend/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   └── utils/
├── [other folders]
└── [config files]
```

---

## Completed Work

### Database
- [ ] Database connection setup
- [ ] Users table
- [ ] Orders table
- [ ] Order Items table
- [ ] Inventory Items table
- [ ] [Add more as you create]

### Authentication
- [ ] Login endpoint (with role in response)
- [ ] Logout endpoint
- [ ] Token refresh endpoint
- [ ] Get current user endpoint
- [ ] JWT middleware

### Orders
- [ ] List orders endpoint
- [ ] Get single order endpoint
- [ ] Update order status endpoint
- [ ] [Add more as you implement]

### [Add More Sections as Needed]

---

## Currently Working On
**Feature**: [What you're implementing right now]

**Files Being Modified**:
- `path/to/file1.js` - [What you're doing]
- `path/to/file2.js` - [What you're doing]

**Progress**:
- [x] Step 1 done
- [x] Step 2 done
- [ ] Step 3 in progress
- [ ] Step 4 pending

**Blockers/Questions**:
- [Any issues or decisions needed]

---

## Files Created/Modified Recently
| File | Status | Description |
|------|--------|-------------|
| `src/models/User.js` | Created | User model with role enum |
| `src/routes/auth.js` | Modified | Added refresh token endpoint |
| [Add your recent files] | | |

---

## Endpoints Implemented

### Authentication
| Endpoint | Method | Status | Notes |
|----------|--------|--------|-------|
| `/api/auth/login` | POST | ✅ Done | Returns role in response |
| `/api/auth/logout` | POST | ✅ Done | |
| `/api/auth/refresh` | POST | 🔄 In Progress | |
| `/api/auth/me` | GET | ❌ Pending | |

### Orders
| Endpoint | Method | Status | Notes |
|----------|--------|--------|-------|
| `/api/orders` | GET | ❌ Pending | |
| `/api/orders/:id` | GET | ❌ Pending | |
| [Add more] | | | |

### [Add More Sections]

---

## Environment Variables Set
```
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=
[List your env vars - NOT the values!]
```

---

## Known Issues / Technical Debt
1. [Issue 1]
2. [Issue 2]

---

## Notes for Next Session
> **IMPORTANT**: Write notes here that will help you (or Claude) continue tomorrow

1. [What to do next]
2. [Any important context]
3. [Decisions made]
4. [Things to remember]

---

## Reference Links
- Frontend Docs: `docs/information-architecture/`
- API Overview: `docs/information-architecture/api-overview.md`
- Data Models: `docs/information-architecture/shared-data-models.md`

---

## How to Resume Work

When starting a new Claude session, use this prompt:

```
I'm building the A2Z Warehouse Management API. Please read these files:

1. docs/information-architecture/BACKEND-START-HERE.md
2. backend-context.md (this file)
3. backend-task-tracker.md

Then help me continue from where I left off. My current task is:
[Describe what you want to work on]
```
