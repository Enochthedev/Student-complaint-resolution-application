# Student Complaint Resolution Application

A comprehensive platform for students to submit complaints and for lecturers/administrators to manage and respond to them. Built with Next.js 16, Supabase, and shadcn/ui.

## Features

### Student Features
- **Login**: Secure authentication system
- **Submit Complaints**: Students can submit complaints openly or anonymously
- **Track Complaints**: View all submitted complaints and their status
- **Notifications**: Receive notifications when lecturers open or respond to complaints
- **Feedback**: Receive and view feedback from lecturers
- **Voting**: Participate in votes created by lecturers
- **Announcements**: View important announcements from lecturers

### Lecturer/Admin Features
- **Receive Complaints**: View all student complaints with filtering
- **Send Feedback**: Respond to complaints with feedback
- **Manage Status**: Update complaint status (pending, in progress, resolved, closed)
- **Create Votes**: Create voting polls for students
- **Make Announcements**: Publish announcements to all students
- **Notifications**: Automatic notifications when new complaints are submitted

## Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Backend**: Supabase (PostgreSQL database, Authentication, Real-time subscriptions)
- **Styling**: Tailwind CSS v4

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account and project

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Enochthedev/Student-complaint-resolution-application.git
cd Student-complaint-resolution-application
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env.local`
   - Update with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. Set up the database:
   - Go to your Supabase project's SQL Editor
   - Run the SQL schema from `supabase/schema.sql`
   - This will create all necessary tables, policies, and triggers

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Database Schema

The application uses the following main tables:

- **profiles**: User profiles with role information (student, lecturer, admin)
- **complaints**: Student complaints with status tracking
- **feedback**: Lecturer feedback on complaints
- **votes**: Voting polls created by lecturers
- **vote_responses**: Student responses to votes
- **announcements**: Announcements from lecturers
- **notifications**: System notifications for users

All tables have Row Level Security (RLS) enabled for data protection.

## Project Structure

```
├── app/
│   ├── login/          # Login page
│   ├── student/        # Student dashboard
│   ├── lecturer/       # Lecturer/admin dashboard
│   └── page.tsx        # Home page (redirects to login)
├── components/
│   └── ui/             # shadcn/ui components
├── lib/
│   ├── supabase/       # Supabase client configurations
│   ├── utils.ts        # Utility functions
│   └── database.types.ts # TypeScript types for database
├── supabase/
│   └── schema.sql      # Database schema
└── middleware.ts       # Authentication middleware
```

## Usage

### For Students

1. Log in with your credentials
2. Submit a complaint using the "New Complaint" button
3. Choose to submit openly or anonymously
4. View your complaints and their status
5. Check notifications for lecturer responses
6. Participate in active votes

### For Lecturers/Admins

1. Log in with your credentials
2. View all student complaints in the dashboard
3. Update complaint status as you work on them
4. Send feedback to students on their complaints
5. Create votes for students to participate in
6. Make announcements visible to all users

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Security

- Row Level Security (RLS) enabled on all tables
- Authentication required for all routes (except login)
- Role-based access control
- Anonymous complaint support
- Secure session management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Support

For support, please open an issue in the GitHub repository.
