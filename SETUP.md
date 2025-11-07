# Setup Guide - Student Complaint Resolution Application

This guide will help you set up and run the Student Complaint Resolution Application.

## Prerequisites

Before you begin, ensure you have:

1. **Node.js 18+** installed on your machine
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **A Supabase Account**
   - Sign up at [supabase.com](https://supabase.com/)
   - Create a new project

## Step 1: Clone the Repository

```bash
git clone https://github.com/Enochthedev/Student-complaint-resolution-application.git
cd Student-complaint-resolution-application
```

## Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 16
- React 19
- Supabase client libraries
- Tailwind CSS
- shadcn/ui components

## Step 3: Configure Environment Variables

1. Copy the example environment file:
```bash
cp .env.example .env.local
```

2. Update `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

To find your Supabase credentials:
- Go to your Supabase project dashboard
- Click on Settings → API
- Copy the Project URL and anon public key

## Step 4: Set Up the Database

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Copy the contents of `supabase/schema.sql`
4. Paste and run the SQL script in the SQL Editor

This will create:
- All necessary tables (profiles, complaints, feedback, votes, etc.)
- Row Level Security (RLS) policies
- Database triggers for notifications
- Indexes for performance

## Step 5: Create Initial Users

You'll need to create users through Supabase Authentication:

### Option 1: Using Supabase Dashboard

1. Go to Authentication → Users
2. Click "Add user"
3. Enter email and password
4. After creating, go to Table Editor → profiles
5. Insert a row with the user's ID and role (student/lecturer/admin)

### Option 2: Enable Email Signup

1. Go to Authentication → Providers
2. Enable Email provider
3. Users can sign up through the app (you'll need to add a signup page)

### Quick Test Setup

Run this SQL to create test users (ONLY for development):

```sql
-- Insert test student
INSERT INTO auth.users (id, email)
VALUES ('11111111-1111-1111-1111-111111111111', 'student@test.com');

INSERT INTO public.profiles (id, email, full_name, role)
VALUES ('11111111-1111-1111-1111-111111111111', 'student@test.com', 'Test Student', 'student');

-- Insert test lecturer
INSERT INTO auth.users (id, email)
VALUES ('22222222-2222-2222-2222-222222222222', 'lecturer@test.com');

INSERT INTO public.profiles (id, email, full_name, role)
VALUES ('22222222-2222-2222-2222-222222222222', 'lecturer@test.com', 'Test Lecturer', 'lecturer');
```

Then set passwords in Supabase Dashboard → Authentication → Users.

## Step 6: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 7: Test the Application

### As a Student:

1. Navigate to `/login`
2. Login with student credentials
3. You'll be redirected to `/student`
4. Try:
   - Submitting a complaint
   - Viewing notifications
   - Participating in votes (if any)

### As a Lecturer:

1. Navigate to `/login`
2. Login with lecturer credentials
3. You'll be redirected to `/lecturer`
4. Try:
   - Viewing student complaints
   - Sending feedback
   - Creating a vote
   - Making an announcement

## Production Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com/)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Scripts Reference

- `npm run dev` - Start development server (port 3000)
- `npm run build` - Create production build
- `npm start` - Run production server
- `npm run lint` - Run ESLint for code quality

## Troubleshooting

### "Cannot connect to Supabase"

- Check your environment variables are correct
- Verify your Supabase project is active
- Check internet connection

### "Permission denied" errors

- Ensure RLS policies are correctly set up
- Verify user role in profiles table
- Check that user is authenticated

### Build errors

- Delete `.next` folder and `node_modules`
- Run `npm install` again
- Try `npm run build` again

### Database connection issues

- Verify Supabase project is not paused
- Check project URL is correct
- Ensure anon key is valid

## Security Considerations

### For Production:

1. **Never commit** `.env.local` to version control
2. **Enable Email Confirmations** in Supabase Auth settings
3. **Set up proper CORS** in Supabase settings
4. **Review RLS policies** to ensure data security
5. **Enable rate limiting** on Supabase API
6. **Use HTTPS** in production

### Password Requirements:

Set strong password requirements in Supabase:
- Minimum 8 characters
- Mix of uppercase, lowercase, numbers
- Special characters recommended

## Database Backups

1. Go to Supabase Dashboard → Database → Backups
2. Enable automatic backups
3. Download manual backups regularly for important data

## Monitoring

### Supabase Monitoring:

- Check API usage in Dashboard → Reports
- Monitor database size
- Review error logs in Dashboard → Logs

### Application Monitoring:

Consider adding:
- Sentry for error tracking
- Google Analytics for usage metrics
- Vercel Analytics (if deployed on Vercel)

## Support

For issues or questions:
- Check the [README.md](README.md) file
- Review Supabase [documentation](https://supabase.com/docs)
- Check Next.js [documentation](https://nextjs.org/docs)
- Open an issue on GitHub

## Next Steps

After basic setup, consider:

1. **Adding Email Templates** for notifications
2. **Implementing File Uploads** for complaint attachments
3. **Adding Real-time Updates** using Supabase Realtime
4. **Creating Admin Dashboard** for analytics
5. **Adding Search Functionality** for complaints
6. **Implementing Filters** by category, status, date
7. **Adding Export Features** for reports

## License

This project is open source and available under the MIT License.
