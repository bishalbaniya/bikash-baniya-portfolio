# Deployment Guide — Bikash Baniya

## Overview

| Component | Provider | Purpose |
|-----------|----------|---------|
| Frontend | Vercel | Next.js hosting, ISR, edge functions |
| Database | Supabase PostgreSQL | Payload CMS data |
| Storage | Cloudflare R2 | Media uploads (images, audio) |
| DNS | Cloudflare | Domain, SSL, CDN |

---

## Prerequisites

- Vercel account
- Supabase project with PostgreSQL
- Cloudflare account with R2 bucket
- Domain name (configured in Cloudflare)

---

## Environment Variables

Create these in your Vercel project settings (Settings → Environment Variables).

### Required

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Supabase PostgreSQL connection string | `postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres` |
| `PAYLOAD_SECRET` | Random string for Payload encryption | `openssl rand -base64 32` |
| `NEXT_PUBLIC_SITE_URL` | Production site URL | `https://bikashbaniya.com` |

### Cloudflare R2

| Variable | Description | Required |
|----------|-------------|----------|
| `R2_ACCOUNT_ID` | Cloudflare account ID | Yes (if using R2) |
| `R2_ACCESS_KEY_ID` | R2 API key | Yes (if using R2) |
| `R2_SECRET_ACCESS_KEY` | R2 secret key | Yes (if using R2) |
| `R2_BUCKET_NAME` | R2 bucket name | Yes (if using R2) |
| `R2_ENDPOINT` | R2 endpoint URL | No (auto-derived) |
| `R2_REGION` | R2 region | No (default: `auto`) |
| `R2_PUBLIC_URL` | Public R2 URL | No |

### Revalidation (Optional)

| Variable | Description |
|----------|-------------|
| `REVALIDATION_SECRET` | Secret for revalidation API |

---

## Deployment Steps

### 1. Database Setup

1. Create a new Supabase project
2. In SQL Editor, run:
   ```sql
   -- No manual setup needed; Payload will create tables on first deploy
   ```
3. Copy the connection string from Supabase → Settings → Database → Connection string
4. Add it as `DATABASE_URL` in Vercel

### 2. Cloudflare R2 Setup

1. Create an R2 bucket (e.g., `bikash-baniya-media`)
2. Create an API token with R2 edit permissions
3. Note your Account ID
4. Configure bucket for public access or use a custom domain
5. Add R2 environment variables to Vercel

### 3. Vercel Deployment

1. Import the repository into Vercel
2. Add all environment variables
3. Deploy

Vercel will automatically:
- Run `npm run build`
- Detect Payload and configure it
- Set up ISR based on `revalidate` values

### 4. Post-Deploy

1. Visit `https://your-domain.com/admin` to access Payload CMS
2. Create your first admin user
3. Upload media and create content
4. Verify frontend renders correctly

---

## Payload Admin Protection

The admin is protected by Payload's built-in authentication:

- Default route: `/admin`
- Uses the `users` collection for auth
- Configure your first admin user via the setup screen
- Consider enabling 2FA in Payload admin settings

### Locking Down Admin (Optional)

To restrict admin access further, add to `next.config.ts`:

```ts
async headers() {
  return [
    {
      source: '/admin/:path*',
      headers: [
        { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
      ],
    },
  ]
}
```

---

## Backup Strategy

### Database
- Supabase provides automated daily backups (7-day retention on Pro)
- Export manually via Supabase dashboard or `pg_dump`
- Frequency: weekly manual export recommended

### Media
- R2 does not have built-in versioning
- Enable R2 bucket versioning for production media
- Schedule periodic R2 bucket exports to a separate bucket

### Code
- Git repository is the source of truth
- Tag releases before deployment

---

## Rollback Strategy

### Vercel
1. Go to Deployments in Vercel dashboard
2. Find the previous successful deployment
3. Click "Promote to Production"

### Database
- Restore from Supabase backup if needed
- Use Supabase point-in-time recovery for Pro plans

---

## CMS Content Updates → Frontend Refresh

The current setup uses ISR with a 1-hour revalidation window. For immediate updates:

1. **Manual revalidation**: Call the revalidation API
   ```bash
   curl -X POST https://your-domain.com/api/revalidate \
     -H "Content-Type: application/json" \
     -d '{"secret":"YOUR_SECRET","path":"/"}'
   ```

2. **Payload webhook**: Configure a webhook in Payload admin:
   - URL: `https://your-domain.com/api/revalidate`
   - Secret: Match `REVALIDATION_SECRET`
   - Trigger: On publish for all collections

---

## Performance Checklist

- [ ] Enable Vercel Edge Network (automatic)
- [ ] Configure R2 with custom domain for faster media delivery
- [ ] Use `next/font` for optimized font loading (already configured)
- [ ] Images use `next/image` with proper sizes (already configured)
- [ ] ISR enabled on all CMS-driven pages (already configured)

---

## Security Checklist

- [ ] `PAYLOAD_SECRET` is set and random
- [ ] Admin is not publicly indexed (`/admin` excluded from robots)
- [ ] Security headers are enabled
- [ ] Database credentials are not exposed
- [ ] R2 bucket is not publicly writable
