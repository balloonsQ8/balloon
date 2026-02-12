# Balloonat-Balloon@ Multi-Vendor Marketplace

A production-ready marketplace for kids' toys and services, built with Next.js 15, TypeScript, Prisma, and Tailwind CSS.

## 🚀 Quick Start (Docker)

1. Clone the repo
2. Create `.env` from `.env.example`
3. Run `docker-compose up -d`
4. The app will be available at `http://localhost:3000`

## 🛠️ Local Development Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   Update `.env` with your PostgreSQL credentials.

3. **Database Setup:**
   ```bash
   npx prisma migrate dev
   npm run seed
   ```

4. **Run Dev Server:**
   ```bash
   npm run dev
   ```

## 🧪 Testing

- **Unit Tests:** `npm test`
- **E2E Tests:** `npm run e2e`
- **Linting:** `npm run lint`

## 🔐 Credentials (Seed Data)

- **Admin:** `admin@balloonat.com` / `Password123!`
- **Vendor:** `vendor1@example.com` / `Password123!`
- **Customer:** (Create via Signup)

## 🏗️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** PostgreSQL + Prisma
- **Auth:** NextAuth.js
- **Testing:** Vitest + Playwright
- **Deployment:** Docker / Docker Compose

## 📁 Project Structure

- `src/app`: Routes and Page components
- `src/components`: Reusable UI elements
- `src/context`: React Context (Cart, etc.)
- `src/lib`: Utilities (Prisma, Auth, Pricing)
- `prisma`: Schema and seed scripts
- `playwright`: E2E test suites

---
Designed with ❤️ for families in Kuwait.
