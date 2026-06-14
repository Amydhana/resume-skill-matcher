# SkillMatcher AI - Resume & Job Skill Analysis Platform

An intelligent full-stack web application that uses NLP and Machine Learning to analyze resumes, extract skills from job descriptions, perform skill matching, and provide personalized learning recommendations.

## 🚀 Features

### Core Functionality
- **Resume Parsing**: Extract text and skills from PDF/DOCX files using NLP
- **Job Description Analysis**: Parse job requirements and identify required skills
- **Advanced Skill Matching**: Use semantic similarity scoring with Sentence Transformers
- **Gap Analysis**: Identify missing skills and partial matches
- **Intelligent Recommendations**: Personalized learning resources with priority scoring
- **Interactive Dashboard**: Modern React UI with data visualizations

### Technology Stack
- **Frontend**: React.js + Tailwind CSS + Recharts
- **Backend**: Python FastAPI + NLP Libraries
- **Database**: MongoDB (async with Motor)
- **ML/NLP**: SpaCy, Sentence Transformers, Transformers
- **Document Processing**: pdfplumber, python-docx

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+
- MongoDB (local or cloud)

### Backend Setup
1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Download SpaCy model:
```bash
python -m spacy download en_core_web_sm
```

5. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your MongoDB connection string
```

6. Run the FastAPI server:
```bash
python main.py
# Or: uvicorn main:app --reload
```

The backend will be available at `http://localhost:8000`

### Frontend Setup
1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

### Database Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Create database named `skill_matcher_db`
3. Update connection string in `.env` file

## 📖 API Documentation

Once the backend is running, visit:
- **Interactive API docs**: http://localhost:8000/docs
- **Alternative docs**: http://localhost:8000/redoc

### Main Endpoints

#### `/analyze` (POST)
Complete analysis endpoint - upload resume and job description
```bash
curl -X POST "http://localhost:8000/analyze" \
  -H "Content-Type: multipart/form-data" \
  -F "resume_file=@resume.pdf" \
  -F "job_description=Job description text here..."
```

#### `/parse_resume` (POST)
Parse resume file and extract skills
```bash
curl -X POST "http://localhost:8000/parse_resume" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@resume.pdf"
```

#### `/parse_job_description` (POST)
Extract skills from job description text
```bash
curl -X POST "http://localhost:8000/parse_job_description" \
  -H "Content-Type: application/json" \
  -d '{"text": "Job description text..."}'
```

#### `/match_skills` (POST)
Match resume skills with job requirements
```bash
curl -X POST "http://localhost:8000/match_skills" \
  -H "Content-Type: application/json" \
  -d '{
    "resume_skills": ["Python", "JavaScript", "React"],
    "job_skills": ["Python", "AWS", "Docker"]
  }'
```

## 🏗️ Project Structure

```
skill-matcher-ai/
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── services/
│   │   ├── resume_parser.py    # Resume parsing with NLP
│   │   ├── job_parser.py       # Job description analysis
│   │   ├── skill_matcher.py    # Skill matching algorithms
│   │   └── recommender.py      # Learning recommendations
│   ├── models/                 # Database models
│   ├── config/                 # Database configuration
│   ├── requirements.txt        # Python dependencies
│   └── .env.example           # Environment variables template
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── services/          # API service layer
│   │   ├── App.jsx           # Main application
│   │   └── index.js          # React entry point
│   ├── package.json          # Node.js dependencies
│   └── tailwind.config.js    # Tailwind CSS configuration
└── README.md                 # This file
```

## 🔬 NLP & ML Features

### Resume Parsing
- **Text Extraction**: PDF/DOCX processing with pdfplumber and python-docx
- **Skill Recognition**: Pattern matching + Named Entity Recognition (NER)
- **Contact Info Extraction**: Email, phone, LinkedIn, GitHub using regex
- **Experience Analysis**: Years of experience extraction

### Job Description Analysis
- **Section Parsing**: Automatic detection of requirements, responsibilities, benefits
- **Skill Classification**: Required vs. preferred skills identification
- **Experience Requirements**: Minimum/maximum years extraction
- **Priority Detection**: High-priority skill identification from context

### Skill Matching Algorithm
- **Exact Matching**: Direct skill name comparison with normalization
- **Semantic Similarity**: Sentence Transformers for context-aware matching
- **Synonym Recognition**: Built-in skill synonym database
- **Partial Matching**: String similarity with configurable thresholds
- **Scoring System**: Weighted matching with exact and partial match scores

### Recommendation Engine
- **Priority Scoring**: Skills ranked by importance and frequency
- **Learning Resources**: Curated database of courses and tutorials  
- **Time Estimation**: Realistic learning time estimates
- **Personalized Tips**: Context-aware learning recommendations
- **Multi-Platform**: Free and paid resource options

## 🎯 Use Cases

1. **Job Seekers**: Analyze resume compatibility with job postings
2. **Career Counselors**: Provide data-driven career guidance
3. **HR Professionals**: Streamline candidate screening process
4. **Students**: Identify skill gaps for career preparation
5. **Professionals**: Plan upskilling and career development

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♂️ Support

For support and questions:
- Create an issue in the GitHub repository
- Email: support@skillmatcher.ai

## 🚀 Deployment

### Production Deployment
1. **Backend**: Deploy FastAPI app using Gunicorn + Nginx or Docker
2. **Frontend**: Build React app (`npm run build`) and serve with Nginx
3. **Database**: Use MongoDB Atlas or self-hosted MongoDB
4. **Environment**: Set production environment variables

### Docker Deployment (Optional)
```bash
# Backend
cd backend
docker build -t skillmatcher-api .
docker run -p 8000:8000 skillmatcher-api

# Frontend  
cd frontend
docker build -t skillmatcher-ui .
docker run -p 3000:3000 skillmatcher-ui
```

## 📈 Performance & Scaling

- **Caching**: Implement Redis for resume parsing results
- **Queue System**: Use Celery for background processing
- **Load Balancing**: Deploy multiple FastAPI instances
- **CDN**: Use CDN for static assets and file uploads
- **Monitoring**: Implement logging and performance monitoring

---

**Built with ❤️ using Python, React, and NLP technologies**
