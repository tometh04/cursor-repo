# Travel Agency Management Platform

## Overview
This is a full-stack production-grade travel agency management platform built with:
- **Next.js 15 (App Router)**
- **TypeScript**
- **TailwindCSS**
- **shadcn/ui** (UI Components)
- **Supabase** (Database, Auth, Storage)
- **OpenAI** (AI Copilot & OCR)

## Features
- **Authentication**: Role-based access (SUPER_ADMIN, ADMIN, SELLER, VIEWER).
- **Dashboard**: Owner metrics and KPIs.
- **Sales Pipeline**: Trello-style Kanban (Trello Sync integration ready).
- **Operations**: Trip management, status tracking.
- **Customers**: CRM with document management.
- **Finance**: Payments, Cash Movements, Automatic Commission calculation.
- **AI Copilot**: Chat interface to query business data.
- **OCR**: Automatic data extraction from Passports/IDs.

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Rename `.env.local` and fill in your keys:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=your_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   OPENAI_API_KEY=your_openai_key
   ```

3. **Database Setup**
   Run the SQL script located in `supabase/schema.sql` in your Supabase SQL Editor to create all tables and types.

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## Architecture
- `src/app`: App Router pages and API routes.
- `src/components`: UI components (shadcn/ui) and layout components.
- `src/lib`: Core logic, Supabase clients, AI/OCR services.
- `src/types`: TypeScript definitions (Database schema).
- `src/middleware.ts`: Auth protection and role checks.
