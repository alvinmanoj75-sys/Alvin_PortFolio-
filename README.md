# Alvin Manoj — Cybersecurity Portfolio

A futuristic, dark-mode cybersecurity portfolio built with **Next.js 15**, **Tailwind CSS**, **Framer Motion**, and **Supabase**.

## 🚀 Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### 1. Clone the repository
```bash
git clone https://github.com/alvinmanoj75-sys/Alvin_PortFolio-.git
cd Alvin_PortFolio-
npm install
```

### 2. Set Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials:
```bash
cp .env.local.example .env.local
```

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

> ⚠️ **Never commit `.env.local`** — it is in `.gitignore`.

### 3. Vercel Environment Variables

When deploying to Vercel, add these in **Project Settings → Environment Variables**:

- `NEXT_PUBLIC_SUPABASE_URL` = `https://kaarogczpsmctgtqotxf.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your anon key

### 4. Run locally
```bash
npm run dev
```

## 🗄️ Supabase Setup

The `submissions` table schema:
```sql
create table submissions (
  id bigserial primary key,
  created_at timestamptz default now(),
  name text,
  email text,
  subject text,
  message text,
  file_url text
);

-- Allow public inserts (for the contact form)
alter table submissions enable row level security;
create policy "Allow public insert" on submissions for insert with check (true);
create policy "Allow public select" on submissions for select using (true);
create policy "Allow public delete" on submissions for delete using (true);
```

The `submission-attachments` storage bucket should be set to **public**.

## 🔐 Admin Panel

- URL: `/admin`
- Username: `admin` / Password: `admin`
- Login state stored in `localStorage`

## 🛠️ Tech Stack

- **Next.js 15** (App Router)
- **Tailwind CSS v4**
- **Framer Motion** — animations
- **Supabase** — database + storage
- **Lucide React** — icons
- **Orbitron + JetBrains Mono** — fonts
