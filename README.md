# PaperTrail — Order Tracking & Workflow Management

A full-stack order tracking and workflow management application designed to help operations teams monitor customer orders, manage processing stages, track deadlines, and maintain a clear history of workflow activities.

**Live Application:** [PaperTrail](https://papertrail-order-tracker-seven.vercel.app)  
**Source Code:** [GitHub Repository](https://github.com/Abhishekbit775/papertrail-order-tracker)

---

## Overview

PaperTrail provides a centralized workspace for managing orders throughout their processing lifecycle. It gives operations teams visibility into order progress, upcoming deadlines, delayed work, and pending tasks.

The application focuses on making workflow operations easier to understand and manage through a structured dashboard, controlled status transitions, hold and resume functionality, and activity tracking.

## Features

### 1. Operations Dashboard
- Overview of total open, late, at-risk, and delivered orders.
- Centralized order listing with customer and service information.
- Quick visibility into order stages and deadlines.

### 2. Order Management
- View individual order details.
- Track customer information, service type, current stage, and due dates.
- Move orders through their defined processing lifecycle.
- Restrict status updates to valid next-stage transitions.

### 3. Hold & Resume Workflow
- Place an order on hold when additional information or action is required.
- Record the reason for placing an order on hold.
- Resume the order from its previously saved workflow stage.

### 4. Deadline Monitoring
- Identify late and at-risk orders.
- Monitor order deadlines and processing progress.
- Use deadline information to prioritize pending work.

### 5. Suggested Work Queue
- Displays prioritized work for operations teams.
- Uses a heuristic based on late work, approaching deadlines, and earlier workflow stages.
- Helps teams identify which orders may need attention first.

### 6. Activity History
- Maintains a history of order workflow events.
- Records status changes and hold/resume activities.
- Provides visibility into how an order has progressed.

### 7. Customer Tracking
- Provides a customer-facing order tracking interface.
- Allows customers to check their order progress using the available tracking details.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | CSS |
| Backend | Next.js server-side functionality |
| ORM | Prisma |
| Database | PostgreSQL (Neon) |
| Deployment | Vercel |
| Version Control | Git, GitHub |

---

## Order Workflow

PaperTrail follows a structured order-processing lifecycle:

`RECEIVED → DOCS_CHECKED → SUBMITTED → ISSUED → DELIVERED`

Orders can also be placed on hold when processing cannot continue.

The hold/resume functionality preserves the previous workflow stage, allowing the order to continue from where it was paused.

**Workflow principles:**
- Only valid next-stage transitions are allowed.
- Delivered orders are treated as completed.
- Hold reasons are recorded.
- Workflow activities are maintained in the order history.

---

## Project Structure

```text
papertrail/
│
├── app/                  # Next.js application routes and pages
├── components/           # Reusable UI components
├── lib/                  # Shared utilities and application logic
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Initial order dataset
├── screenshots/          # Application screenshots
├── tests/                # Automated tests
│
├── .env.example          # Environment variable template
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- PostgreSQL database (or a Neon PostgreSQL project)

### 1. Clone the repository

```bash
git clone https://github.com/Abhishekbit775/papertrail-order-tracker.git
cd papertrail-order-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your-postgresql-connection-string"
```

Replace the placeholder with your PostgreSQL connection string.

Never commit your actual `.env` file or database credentials.

### 4. Generate the Prisma client

```bash
npx prisma generate
```

### 5. Set up the database

```bash
npx prisma db push
```

### 6. Seed the database

```bash
npm run db:seed
```

This loads the sample order dataset used by the application.

**Note:** The current seed script clears existing order and history records before inserting the sample dataset. Use it only when you intend to reset those records.

### 7. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Testing

Run the automated test suite:

```bash
npm test
```

The tests cover key workflow logic, including:

- Working-day calculations and weekend handling.
- Valid next-stage order transitions.
- Delivered-order completion behaviour.

---

## Sample Dataset

The application includes 12 sample orders with references ranging from `PT-1001` to `PT-1012`.

The dataset contains different customers, service types, processing stages, due dates, and workflow states to demonstrate order tracking and operations management.

---

## Deployment

The application is deployed using Vercel, with Neon PostgreSQL as the hosted database.

**Live URL:** https://papertrail-order-tracker-seven.vercel.app

---

## Future Improvements

- Role-based access control for different operations users.
- Notifications for approaching and missed deadlines.
- Advanced search and reporting.
- More detailed operational analytics.
- Improved audit information and user attribution.

---

## Author

**Abhishek Kumar**

GitHub: [@Abhishekbit775](https://github.com/Abhishekbit775)

---

*PaperTrail — Bringing visibility and structure to order workflows.*
