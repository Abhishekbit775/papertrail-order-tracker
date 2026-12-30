# PaperTrail — Glob eia Engineering Internship Take-home

A small order-tracking app for a fictional document service. Built with Next.js App Router, TypeScript, Prisma, SQLite and Vitest.

## Requirements
- Node.js 20.9+ (Node 22 recommended)
- npm

## Run locally
```bash
npm install
cp .env.example .env
npx prisma generate
npm run db:push
npm run db:seed
npm run dev
```
On Windows PowerShell, replace `cp .env.example .env` with `Copy-Item .env.example .env`.
Open http://localhost:3000.

## Tests
```bash
npm test
```

## Main features
- Operations list with stage and deadline filters.
- Due dates calculated from service targets in working days (Monday–Friday; public holidays are not modelled).
- Late means due date is before the configured reference date and the order is not delivered. At risk means due today or within the next two working days.
- Stage changes are validated on the server and can advance exactly one step.
- Orders can be put on hold from any non-delivered stage with a required reason, then resumed to the previous stage.
- Activity history records action, old/new stage, actor and timestamp.
- Customer tracking requires both order reference and matching email; it exposes only customer-safe status information.
- Part 2 work queue ranks open, non-held orders using lateness, customer-needed-by proximity and stage. This is a heuristic, not an automatic assignment.

## Decisions and assumptions
- `TODAY` is `2027-01-11` in `lib/rules.ts`, so results are comparable. Change it in one place for a different evaluation date.
- Day 1 is the first working day after receipt. The due date is the Nth working day after `receivedOn`.
- `neededBy` is a customer-requested date, distinct from the service target due date.
- The source sample contains duplicate customer/order details for PT-1007 and PT-1008; both are preserved as separate references.
- Mei Tanaka's email is normalized to lowercase and trimmed on seed. Customer lookup normalizes email input similarly.
- Orders already on hold return to `heldFrom`; hold time is not counted as an extension to the service target in this first version.
- A missing hold reason in source data (PT-1009) is displayed as “Not provided in sample data”.
- Public holidays are ignored as instructed. No authentication was requested; the operations actor is a typed name, not a verified identity.
- The prioritization heuristic is intentionally simple and explainable. It may prioritize incorrectly when dependencies, workload, document complexity or customer urgency are not represented.

## Part 2: prioritization explanation (README-ready, under 200 words)
The work queue excludes delivered and on-hold orders, then ranks the remaining orders using a transparent score. Late orders receive the strongest boost, followed by orders due today or within the next two working days. A customer-needed-by date that is approaching adds further weight, and orders earlier in the workflow receive a smaller tie-breaking preference because they may need more operational steps. The dashboard displays the top ten references for the operations lead to review; it does not assign work automatically.

This can choose badly when a seemingly urgent order is blocked by a missing customer document, or when one order takes much longer than another. Before building a more advanced scheduler, I would ask how the team measures effort, whether some authorities or services have fixed processing windows, whether customer urgency overrides the standard SLA, and whether work should be balanced across individual staff members.

## New tool learned
Prisma was selected as the unfamiliar tool. The schema defines relational orders and history, and Prisma Client provides typed database access. The main learning curve is understanding schema migrations and generated client types; `prisma db push` is used here for a quick take-home setup.

## AI use disclosure — edit to reflect your actual process
AI assistance was used for scaffolding and reviewing implementation ideas. I checked the business rules against the assignment, reviewed the generated code, and would validate edge cases with tests. Replace this section with an accurate description of the tools you actually used, what you verified, and one suggestion you rejected or corrected.

## Known gaps / next steps
- Add authentication and role-based access for operations users.
- Add pagination, search, and richer audit metadata.
- Model public holidays if the business later requires them.
- Add tests for hold/resume, customer privacy and prioritization edge cases.
- Replace the heuristic with an operations-approved scoring model after interviewing the lead.
- Add accessibility review and production database/deployment configuration.

## Demo video outline (3–5 minutes)
1. Show dashboard counts and filters.
2. Open an order, explain due-date/risk calculation, and advance one valid stage.
3. Put an order on hold with a reason, then resume it.
4. Show the history log.
5. Demonstrate customer tracking with a matching reference/email and a failed mismatch.
6. Explain the top-ten queue and its limitations.
7. Briefly show the Prisma schema and a test.
