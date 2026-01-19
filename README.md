# Academic Publishing Platform

A professional academic and business publishing platform built with FastAPI (backend) and React + Vite (frontend), inspired by Harvard Business School Publishing.

## 🏗️ Architecture

### Backend (FastAPI)
- **Framework**: FastAPI with async support
- **Database**: SQLite with SQLAlchemy ORM
- **Authentication**: JWT-based with role-based access control
- **Search**: Full-text search capabilities
- **File Upload**: Secure PDF and image upload handling

### Frontend (React + Vite)
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development
- **Styling**: Tailwind CSS with custom design system
- **State Management**: TanStack Query for server state
- **Routing**: React Router for client-side navigation

## 🚀 Features

### Content Types
- **Articles**: Scholarly articles and research papers
- **Case Studies**: Real-world business and academic case studies
- **Books**: Full-length publications and monographs
- **Book Chapters**: Individual chapters from larger works
- **Teaching Notes**: Educational materials and guides
- **Collections**: Curated series of related publications

### User Roles
- **Reader**: Access to published content
- **Editor**: Content creation and editing permissions
- **Institutional**: Enhanced access for organizations
- **Admin**: Full system administration

### Key Features
- Advanced search and filtering
- PDF viewer and download
- Author profiles and attribution
- Topic categorization
- Collections and series
- Citation generation
- Mobile-responsive design
- SEO optimization

## 🛠️ Quick Setup

### One-Command Setup (Recommended)

```bash
python run_setup.py
```

This automatically:
- ✅ Creates virtual environment
- ✅ Installs all dependencies
- ✅ Sets up SQLite database
- ✅ Loads sample data

### Manual Setup

#### Prerequisites
- Python 3.8+
- Node.js 18+
- Git

#### Backend Setup

1. **Create virtual environment:**
   ```bash
   python -m venv backend/venv
   ```

2. **Activate environment:**
   ```bash
   # Windows
   backend\venv\Scripts\activate

   # macOS/Linux
   source backend/venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r backend/requirements.txt
   ```

4. **Setup database and sample data:**
   ```bash
   python backend/init_database.py
   ```

5. **Start the backend server:**
   ```bash
   cd backend
   uvicorn app.main:app --reload
   ```

   Backend will be available at: `http://localhost:8000`
   - API docs: `http://localhost:8000/docs`

#### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

   Frontend will be available at: `http://localhost:5173`

## 📁 Project Structure

```
├── backend/
│   ├── app/
│   │   ├── auth/           # JWT authentication & RBAC
│   │   ├── core/           # Configuration & settings
│   │   ├── database/       # SQLite models & session
│   │   ├── models/         # SQLAlchemy models
│   │   ├── routers/        # FastAPI route handlers
│   │   ├── schemas/        # Pydantic validation schemas
│   │   └── services/       # Business logic services
│   ├── init_database.py    # Database initialization script
│   ├── requirements.txt
│   └── venv/               # Virtual environment
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API service functions
│   │   └── utils/          # Utility functions
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── run_setup.py           # One-command setup script
├── start_backend.bat      # Windows backend starter
├── start_frontend.bat     # Windows frontend starter
└── README.md
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL=sqlite:///./publishing.db
SECRET_KEY=your-secret-key-here-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
UPLOAD_DIRECTORY=uploads
MAX_UPLOAD_SIZE=52428800
```

## 🎨 Design System

### Color Palette
- **Primary**: Slate grays for professional academic feel
- **Accent**: Red for calls-to-action and highlights
- **Neutral**: Clean whites and subtle grays

### Typography
- **Headlines**: Serif fonts for credibility
- **Body**: Clean sans-serif for readability
- **Academic focus**: Optimized line heights and spacing

### Components
- Card-based layout for publications
- Hierarchical information design
- Consistent spacing and visual rhythm
- Mobile-first responsive design

## 🔍 API Endpoints

### Publications
- `GET /api/publications` - List publications with filtering
- `GET /api/publications/{id}` - Get single publication
- `POST /api/publications` - Create publication (Editor+)
- `PUT /api/publications/{id}` - Update publication (Editor+)
- `DELETE /api/publications/{id}` - Delete publication (Admin)

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Authors & Topics
- `GET /api/authors` - List authors
- `GET /api/authors/{id}` - Get author details
- `GET /api/topics` - List topics

### Collections
- `GET /api/collections` - List collections
- `GET /api/collections/{id}` - Get collection details

## 🚀 Deployment

### Backend Deployment
```bash
# Production server
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend Deployment
```bash
# Build for production
npm run build

# Serve static files
npm run preview
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## 📈 Future Enhancements

- [ ] ElasticSearch integration for advanced search
- [ ] Payment processing for premium content
- [ ] Institutional subscriptions
- [ ] Advanced analytics dashboard
- [ ] API rate limiting and caching
- [ ] Content recommendation engine
- [ ] Multi-language support
- [ ] Advanced PDF annotation tools

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions or support, please open an issue on GitHub or contact the development team.

---

Built with ❤️ for the academic and business publishing community.