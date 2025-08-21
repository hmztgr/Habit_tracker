# HabitTracker

A comprehensive habit tracking application with social features and gamification, built with modern web technologies.

## 🚀 Features

### Core Features (Phase 1 - MVP)
- ✅ **User Authentication** - Secure registration and login with JWT
- ✅ **Habit Management** - Create, edit, and delete custom habits
- ✅ **Daily Tracking** - Mark habits as complete with optional notes
- ✅ **Progress Visualization** - Calendar view and streak counters
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile

### Advanced Features (Phase 2)
- 🔄 **Mobile Apps** - React Native apps for iOS and Android
- 🔔 **Push Notifications** - Customizable reminders
- 🎮 **Gamification** - Points, streaks, and achievements
- 📊 **Analytics** - Detailed progress reports and insights
- 📱 **Habit Templates** - Pre-defined habit suggestions

### Social Features (Phase 3)
- 👥 **Habit Buddies** - Connect with accountability partners
- 🌍 **User Matching** - Smart matching based on habits and location
- 👨‍👩‍👧‍👦 **Groups** - Join communities around shared habits
- 🔒 **Privacy Controls** - Granular privacy settings

### Enterprise Features (Phase 4)
- 🖥️ **Desktop App** - Electron-based desktop application
- 📈 **Advanced Analytics** - Comprehensive habit insights
- 🔐 **Enterprise Security** - Advanced security features
- 📤 **Data Export** - Export personal data in multiple formats

## 🏗️ Architecture

### Tech Stack
- **Frontend**: React + TypeScript + Tailwind CSS + Zustand
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL + Supabase
- **Mobile**: React Native + Expo
- **Desktop**: Electron
- **Authentication**: Supabase Auth + JWT
- **Deployment**: Vercel (Frontend) + Supabase (Backend/DB)

### Project Structure
```
habittracker/
├── backend/          # Node.js/Express API server
├── frontend/         # React web application
├── mobile/           # React Native mobile app (future)
├── desktop/          # Electron desktop app (future)
├── shared/           # Shared TypeScript types and utilities
├── database/         # Database schema and setup scripts
└── docs/            # Additional documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm 9+
- Git
- Supabase account (free tier works)

### 1. Clone and Install
```bash
git clone <repository-url>
cd habittracker
npm install
```

### 2. Database Setup
1. Create a new project at [supabase.com](https://supabase.com)
2. Run the SQL schema from `database/schema.sql` in your Supabase SQL editor
3. Note your project URL and API keys

### 3. Environment Configuration

**Backend** - Create `backend/.env`:
```env
PORT=3001
NODE_ENV=development

# Supabase
DATABASE_URL=postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres
SUPABASE_URL=https://[project-ref].supabase.co
SUPABASE_ANON_KEY=[your-anon-key]
SUPABASE_SERVICE_ROLE_KEY=[your-service-role-key]

# JWT
JWT_SECRET=[generate-a-secure-secret]
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_SECRET=[generate-another-secret]
REFRESH_TOKEN_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3000
```

**Frontend** - Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:3001/api/v1
VITE_SUPABASE_URL=https://[project-ref].supabase.co
VITE_SUPABASE_ANON_KEY=[your-anon-key]
```

### 4. Build Shared Package
```bash
cd shared
npm run build
cd ..
```

### 5. Start Development Servers
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run dev:backend    # Starts on http://localhost:3001
npm run dev:frontend   # Starts on http://localhost:3000
```

### 6. Open the Application
Visit [http://localhost:3000](http://localhost:3000) to see the app!

## 📱 Development Workflow

### Running Individual Services
```bash
# Backend only
cd backend && npm run dev

# Frontend only  
cd frontend && npm run dev

# Build shared types
cd shared && npm run build
```

### Code Quality
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Testing
npm run test
```

## 🗄️ Database Schema

The application uses PostgreSQL with the following main tables:

- **users** - User accounts and preferences
- **habits** - User-created habits with categories
- **habit_completions** - Daily completion records
- **user_connections** - Social connections between users
- **groups** - Community groups for habits
- **habit_templates** - Pre-defined habit suggestions

See `database/schema.sql` for the complete schema and `database/setup.md` for setup instructions.

## 🎯 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/logout` - User logout
- `POST /api/v1/auth/refresh` - Refresh access token

### Habits
- `GET /api/v1/habits` - Get user's habits
- `POST /api/v1/habits` - Create new habit
- `PUT /api/v1/habits/:id` - Update habit
- `DELETE /api/v1/habits/:id` - Delete habit
- `POST /api/v1/habits/:id/complete` - Mark habit as complete

### Users
- `GET /api/v1/users/me` - Get current user profile
- `PUT /api/v1/users/me` - Update user profile
- `GET /api/v1/users/me/progress` - Get user progress data

### Social (Future)
- `GET /api/v1/social/match-suggestions` - Get habit buddy suggestions
- `POST /api/v1/social/buddy-request` - Send buddy request
- `GET /api/v1/social/groups` - Get available groups

## 🔒 Security Features

- **Authentication**: JWT-based authentication with refresh tokens
- **Authorization**: Row-Level Security (RLS) in database
- **Input Validation**: Zod schema validation on all inputs
- **Rate Limiting**: API rate limiting to prevent abuse
- **CORS**: Configured for secure cross-origin requests
- **Privacy**: Granular privacy controls for user data

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy to Vercel via GitHub integration
```

### Backend (Supabase Functions or VPS)
```bash
cd backend
npm run build
# Deploy using your preferred method
```

### Environment Variables
Make sure to set all required environment variables in your production environment.

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run specific test suite
cd backend && npm run test
cd frontend && npm run test
```

## 📚 Documentation

- [Product Requirements Document](Project%20documents/PRD.md) - Complete feature specifications
- [Database Setup Guide](database/setup.md) - Database configuration instructions
- [API Documentation](docs/api.md) - Detailed API reference (future)
- [Component Documentation](docs/components.md) - Frontend component guide (future)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write tests for new features
- Use conventional commit messages
- Ensure all tests pass before submitting PR
- Update documentation for new features

## 📋 Roadmap

### Phase 1: MVP Core Features ✅
- [x] Project setup and database schema
- [x] Basic authentication system
- [x] Frontend framework and components
- [ ] Habit CRUD operations
- [ ] Daily completion tracking
- [ ] Basic progress visualization

### Phase 2: Enhanced Features
- [ ] Mobile app development
- [ ] Push notifications
- [ ] Gamification system
- [ ] Advanced analytics

### Phase 3: Social Features
- [ ] User matching algorithm
- [ ] Buddy system
- [ ] Group functionality
- [ ] Social sharing

### Phase 4: Polish & Launch
- [ ] Desktop application
- [ ] Performance optimization
- [ ] Security audit
- [ ] Beta testing program

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Supabase](https://supabase.com) for backend infrastructure
- UI components inspired by [Tailwind UI](https://tailwindui.com)
- Icons provided by [Lucide React](https://lucide.dev)

## 📞 Support

For questions or support:
- Create an issue on GitHub
- Check the documentation in the `docs/` folder
- Review the [troubleshooting guide](docs/troubleshooting.md) (future)

---

**HabitTracker** - Build better habits, together! 🎯