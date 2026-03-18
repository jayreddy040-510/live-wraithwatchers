# WraithWatchers - Ghost Sighting Tracker

A Next.js application for tracking and reporting ghost sightings in your community. This educational project demonstrates building a full-stack application using modern web technologies and AI-assisted development.

## 🔗 Project Links

- **Live Application**: [https://live-wraithwatchers.vercel.app/](https://live-wraithwatchers.vercel.app/)
- **Development Story**: [SpecStory Documentation](https://share.specstory.com/stories/eb1ef5b8-ce67-4568-b910-15df1c5fe3c7?device=c73a313f09e821600d9ec6bf28c8a6edd911f90d6d1294979cc7bd6c50af1415)
- **Complete Walkthrough**: [Video Tutorial](https://share.descript.com/view/2LfAnZ0RoDa)

## 📚 Educational Purpose

This project serves as a comprehensive educational resource for students learning how to build complete applications using AI-assisted development processes. It demonstrates:

- Full-stack web application architecture
- Modern React/Next.js development patterns
- Database integration with Supabase
- Interactive mapping with Leaflet
- Responsive UI design with Tailwind CSS
- TypeScript implementation
- AI-driven development workflow

## 🌟 Features

### Core Functionality
- **Interactive Map**: View ghost sightings plotted on an interactive map using Leaflet
- **Sighting Submission**: Submit new ghost sightings with detailed information
- **Statistics Dashboard**: View community statistics including total sightings and most active locations
- **Sightings Table**: Browse all reported sightings in a searchable table format
- **Responsive Design**: Works seamlessly across desktop and mobile devices

### Data Management
- **Real-time Database**: Powered by Supabase for reliable data storage
- **Rich Sighting Data**: Includes location, date, time, description, and optional images
- **Geolocation Support**: Automatic location detection for new sightings
- **Data Validation**: Form validation and error handling

## 🏗️ Technical Architecture

### Frontend (Next.js 15)
- **Framework**: Next.js with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Mapping**: React Leaflet
- **State Management**: React hooks

### Backend & Database
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth (ready for future implementation)
- **API**: Next.js API routes with Supabase client

### Key Components
```
app/
├── components/
│   ├── SightingsMap.tsx      # Interactive map display
│   ├── SightingsTable.tsx    # Data table with filtering
│   ├── SightingsStats.tsx    # Statistics dashboard
│   └── Navigation.tsx        # App navigation
├── post-sighting/           # Sighting submission form
├── confirmation/            # Success confirmation page
└── types/                   # TypeScript definitions

lib/
├── sightings.ts            # Database operations
└── supabase.ts             # Database configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun
- Supabase account and project

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd live-wraithwatchers
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
Create a `.env.local` file with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Database Setup

The application uses Supabase with a `sightings` table containing:
- `id` (primary key)
- `sighting_date` (timestamp)
- `latitude` & `longitude` (coordinates)
- `city` & `state` (location info)
- `notes` (sighting description)
- `time_of_day` (when sighting occurred)
- `apparition_tag` (type of ghost)
- `image_url` (optional image)
- `inserted_at` (creation timestamp)

## 📊 Data Features

- **12,000+ Sample Sightings**: Pre-loaded with extensive ghost sighting data
- **Geographic Distribution**: Sightings across multiple US states
- **Temporal Analysis**: Track sighting patterns over time
- **Community Statistics**: Most active locations and recent activity

## 🛠️ Development Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production application
- `npm run start` - Start production server
- `npm run upload-data` - Upload sample data to database

## 🎨 UI/UX Features

- **Dark Theme Navigation**: Professional black header with ghost logo
- **Interactive Elements**: Hover effects and smooth transitions
- **Loading States**: Elegant loading animations
- **Error Handling**: User-friendly error messages
- **Mobile Responsive**: Optimized for all screen sizes

## 🔮 Future Enhancements

- User authentication and profiles
- Photo upload functionality
- Advanced filtering and search
- Social features (comments, ratings)
- Email notifications for nearby sightings
- Data export capabilities

## 📱 Deployment

The application is deployed on Vercel with automatic deployments from the main branch. The production build uses:
- Next.js static optimization
- Vercel Edge Functions
- Global CDN distribution
- Automatic HTTPS

## 🤝 Contributing

This is an educational project. Students and developers are welcome to:
- Fork the repository
- Submit bug reports
- Suggest new features
- Contribute improvements

## 📄 License

This project is for educational purposes. Please refer to the license file for usage terms.

---

*Built with ❤️ using AI-assisted development to demonstrate modern web application architecture and development practices.*