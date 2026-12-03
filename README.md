# RelayDock

**Distributed Webhook Delivery & Event Management Platform**

RelayDock is a developer-focused platform that helps applications reliably send events to multiple external applications through a single API.

Instead of individually managing webhook delivery, retries, failures, and monitoring, developers can send events to RelayDock. The platform handles delivery to registered destination URLs using background workers and a Redis-backed job queue.

## 1. Problem Statement

Applications often need to notify multiple external services when something happens.

For example, when a student registers in a college application, the application might need to notify:
- College CRM
- Email service
- Analytics application

Without a dedicated delivery system, the original application must manage each destination, HTTP requests, timeouts, failures, and retries.

RelayDock aims to centralize this responsibility.

## 2. How It Works

1. A developer registers their application with RelayDock.
2. They register destination URLs where events should be delivered.
3. Their application sends an event to the RelayDock API.
4. RelayDock authenticates the request and stores the event in PostgreSQL.
5. Delivery jobs are added to Redis using BullMQ.
6. Background workers send HTTP POST requests to registered destinations.
7. Delivery attempts and responses are recorded.
8. Failed deliveries are retried according to a retry policy.
9. Developers monitor events and deliveries through a React dashboard.

### Example Integration

A customer application sends an event to:

`POST https://api.relaydock.com/v1/events`

Example request:

```json
{
  "event": "student.registered",
  "data": {
    "studentId": 101,
    "name": "Rahul Patel",
    "email": "rahul@gmail.com",
    "course": "Computer Engineering"
  }
}
```

RelayDock forwards this event to the customer's registered destination URLs.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Backend | Node.js + Express.js |
| Database | PostgreSQL |
| Job Queue | BullMQ |
| Queue Storage | Redis |
| Validation | Zod |
| HTTP Requests | Axios |
| API Testing | Postman |
| Load Testing | k6 |
| Deployment | Render + Neon |
| Version Control | Git + GitHub |

JavaScript will be used initially to focus on backend architecture and implementation.

## 4. Core Features

### MVP
- Event ingestion API
- API key authentication
- Webhook endpoint registration
- Multiple destination support
- PostgreSQL event and delivery storage
- Redis-backed delivery queue
- Independent background workers
- HTTP webhook delivery
- Delivery status tracking
- Automatic retries
- React monitoring dashboard

### Advanced Features
- Exponential backoff
- Idempotency
- HMAC webhook signatures
- Rate limiting
- Request validation
- Delivery attempt history
- Manual retry
- Transactional Outbox pattern
- SSRF protection
- Concurrent load testing
- Performance monitoring

Only features that are actually implemented and tested will be marked as complete.

## 5. Project Architecture

```text
Customer Application
        |
        | POST /v1/events
        v
   RelayDock API
        |
        | Authentication
        | Validation
        | Save event
        v
   PostgreSQL
        |
        | Create delivery jobs
        v
    Redis / BullMQ
        |
        v
 Background Worker
        |
        | HTTP POST
        |
        +------> Customer CRM
        |
        +------> Email Service
        |
        +------> Analytics Service

Background Worker
        |
        v
   PostgreSQL
        |
        v
 React Dashboard
```

## 6. Planned Database Tables

- `users`: Customer accounts
- `api_keys`: Application API credentials
- `endpoints`: Registered destination URLs
- `events`: Incoming event records and payloads
- `deliveries`: Delivery status for each destination
- `delivery_attempts`: Individual HTTP delivery attempts

PostgreSQL will store permanent application data. Redis will manage background jobs and queue processing.

## 7. Planned Project Structure

```text
relaydock/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/
│   │   ├── queue/
│   │   ├── workers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── app.js
│   │   ├── server.js
│   │   └── worker.js
│   └── sql/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── services/
│       └── hooks/
│
├── receiver/
│
├── README.md
└── .gitignore
```

## 8. Development Roadmap

| Phase | Work | Status |
|---|---|---|
| 1 | Project setup, GitHub, Express, PostgreSQL, Redis | Not started |
| 2 | Database schema and REST APIs | Not started |
| 3 | BullMQ and background worker | Not started |
| 4 | Webhook delivery and retries | Not started |
| 5 | Security and reliability | Not started |
| 6 | React dashboard | Not started |
| 7 | Load testing and performance analysis | Not started |
| 8 | Deployment and documentation | Not started |

## 9. Testing Strategy

Testing will include:

- Sending events through Postman
- Creating a separate Express webhook receiver
- Testing successful delivery
- Testing unavailable destination URLs
- Testing retry and recovery
- Stopping workers and checking pending jobs
- Sending concurrent requests with k6
- Comparing worker concurrency levels
- Measuring API latency and queue processing time
- Analyzing PostgreSQL queries and indexes

Performance numbers will only be documented after actual tests.

## 10. Deployment Plan

| Component | Platform |
|---|---|
| React frontend | Render Static Site |
| Express API | Render Web Service |
| Background worker | Render Background Worker |
| PostgreSQL | Neon |
| Redis | Managed Redis provider |
| Source code | GitHub |

The deployed application should have a public dashboard, public API, and independently running background worker.

## 11. Git Commit Convention

Use meaningful commits after each completed milestone.

Examples:

```text
chore: initialize project
feat: setup express backend
feat: configure PostgreSQL connection
feat: implement endpoint registration
feat: implement event ingestion
feat: integrate BullMQ
feat: build background delivery worker
feat: implement automatic retries
feat: add delivery monitoring dashboard
test: add concurrent load testing
docs: update project documentation
```

## 12. Development Rules

1. Build step by step instead of generating the entire application at once.
2. Understand each component before implementing it.
3. Test APIs before connecting the frontend.
4. Use Git commits after working milestones.
5. Keep API, worker, and frontend responsibilities separate.
6. Test failure scenarios, not just successful requests.
7. Never claim a feature or performance metric that has not been verified.
8. Complete local development before deployment.

---

## Project Handover Instructions

This README is the central project context for future development conversations.

When continuing this project in a new conversation:

- Read this README first.
- Identify the current completed phase.
- Ask for the latest project files or GitHub repository if implementation details are needed.
- Continue from the next unfinished task.
- Do not restart the roadmap or change the technology stack without a clear reason.

**Current project status: Planning stage. Implementation has not started.**