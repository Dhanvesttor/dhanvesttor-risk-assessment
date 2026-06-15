# Deployment Guide — Dhanvesttor Risk Assessment

## Step 1 — Supabase Setup

1. Go to https://gntyzebltxiftemdybyl.supabase.co
2. Click **SQL Editor** in the left sidebar
3. Paste the entire contents of `supabase_setup.sql` and click **Run**
4. Go to **Settings → API → Project API Keys**
5. Copy your **anon / public** key (you'll need it in Step 3)
6. Go to **Authentication → Users → Add user**
   - Add each sales rep with their email + a password
   - They will use these credentials to log into /dashboard

---

## Step 2 — Push to GitHub

```bash
# In the risk-assessment-app folder:
git init
git add .
git commit -m "Initial: Dhanvesttor Risk Assessment App"
git remote add origin https://github.com/YOUR_USERNAME/dhanvesttor-risk-assessment.git
git push -u origin main
```

> Create the GitHub repo first at github.com/new — name it `dhanvesttor-risk-assessment`

---

## Step 3 — Deploy on Vercel

1. Go to https://vercel.com → **Add New Project**
2. Import your `dhanvesttor-risk-assessment` GitHub repo
3. Framework preset: **Vite** (auto-detected)
4. Under **Environment Variables**, add:
   ```
   VITE_SUPABASE_URL   = https://gntyzebltxiftemdybyl.supabase.co
   VITE_SUPABASE_ANON_KEY = <your anon key from Step 1>
   ```
5. Click **Deploy**

Vercel will give you a URL like `dhanvesttor-risk-assessment.vercel.app`

---

## Step 4 — Share the form link

Send clients this URL:
```
https://dhanvesttor-risk-assessment.vercel.app/form
```

Sales reps log in at:
```
https://dhanvesttor-risk-assessment.vercel.app/login
```

---

## Updating the App

Any `git push` to `main` auto-deploys via Vercel. No manual steps needed.
