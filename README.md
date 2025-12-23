# Cloud-Powered Member Registration System

A sleek, modern web application for collecting user data (Name, Email, Phone) and storing it in a Supabase cloud database. Featuring a real-time Admin dashboard to view submissions.

## 🚀 Features
- **Modern UI**: Built with Tailwind CSS and Plus Jakarta Sans.
- **Supabase Backend**: Real-time database integration.
- **Admin Mode**: Toggle between the registration form and a data management table.
- **Validation**: Client-side validation for emails and phone numbers.
- **Responsive**: Works perfectly on mobile and desktop.

## 🛠️ Setup Instructions

### 1. Database Configuration
This project uses Supabase. Ensure you have a `responses` table with the following schema:
```sql
create table responses (
  id uuid primary key default gen_random_uuid(),
  form_id text not null,
  data jsonb not null,
  submitted_at bigint not null
);
```

### 2. Local Environment
If running locally, ensure you have a local server (like Live Server or Vite) to handle the `.tsx` modules.

### 3. API Keys
The keys are currently configured in `services/database.ts`. For production use, it is recommended to use environment variables.

## 📄 License
MIT
