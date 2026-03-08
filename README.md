# Corporate Classifieds

A secure online marketplace for corporate employees to buy and sell items within their community. Only users with verified corporate email addresses can participate.

## Features

- **Corporate Email Authentication**: Only verified corporate emails can register
- **Listing Management**: Create, edit, and manage item listings
- **Search & Filtering**: Find items by keyword, category, price, and condition
- **Responsive Design**: Mobile-friendly interface
- **Secure**: Built with security best practices

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account (free tier)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/deepakbawa02/corporate-classifieds.git
   cd corporate-classifieds
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your Supabase credentials:
   - `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anon key
   - `ALLOWED_EMAIL_DOMAINS`: Comma-separated list of allowed corporate domains

4. Set up the database:
   - Go to your Supabase dashboard
   - Navigate to SQL Editor
   - Run the schema from `supabase/schema.sql`

5. Create a storage bucket:
   - Go to Storage in Supabase dashboard
   - Create a new bucket named `listing-images`
   - Set it as a public bucket

6. Run the development server:
   ```bash
   npm run dev
   ```

7. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (main)/            # Main app pages
│   └── api/               # API routes
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── layout/            # Layout components
│   └── listings/          # Listing-related components
├── lib/
│   ├── supabase/          # Supabase client utilities
│   └── utils.ts           # Helper functions
└── types/                 # TypeScript type definitions
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `ALLOWED_EMAIL_DOMAINS` | Allowed corporate email domains |
| `NEXT_PUBLIC_APP_NAME` | Application name |
| `NEXT_PUBLIC_APP_URL` | Application URL |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

MIT
