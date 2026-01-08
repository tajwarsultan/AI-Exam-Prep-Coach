# 🎓 AI Exam Prep Coach

An intelligent study companion that creates personalized revision plans and provides AI-powered explanations to help students ace their exams with confidence.

## ✨ Features

### 📚 Smart Revision Planning
- **Personalized Study Plans**: AI generates custom revision schedules based on your syllabus and exam date
- **Structured Timeline**: Visual timeline with organized study phases and milestones
- **Progress Tracking**: Mark topics as complete and track your study progress
- **Adaptive Scheduling**: Plans adjust based on available time and topic complexity

### 🤖 AI-Powered Explanations
- **Multiple Explanation Types**: Choose from concise, detailed, examples-focused, or practice-oriented explanations
- **Rich Content**: Comprehensive explanations with key concepts, examples, study techniques, and quizzes
- **Context-Aware**: AI uses your syllabus context to provide relevant explanations

### 📋 Today's Focus
- **Daily Study Sessions**: Focus on one topic per day with clear objectives
- **Interactive Checklists**: Track completion of daily deliverables with checkboxes
- **Goal-Oriented**: Each session includes specific, actionable tasks to complete
- **Progress Visualization**: See completed vs pending topics in your revision plan

### 💡 Study Resources & Tips
- **Curated Resources**: Get recommendations for textbooks, online materials, and study tools
- **Study Techniques**: Learn effective methods for retention and exam preparation
- **Exam Strategies**: Tips for time management, stress reduction, and exam day success

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Azure OpenAI API access

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/your-username/AI-Exam-Prep-Coach.git](https://github.com/ShubhanginiSharma627/AI-Exam-Prep-Coach.git)
   cd AI-Exam-Prep-Coach
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   # Azure OpenAI Configuration
   AZURE_OPENAI_ENDPOINT=https://your-resource.cognitiveservices.azure.com/openai/v1/
   AZURE_OPENAI_KEY=your-api-key
   AZURE_OPENAI_DEPLOYMENT=your-deployment-name
   AZURE_OPENAI_API_VERSION=2025-12-11
   
   # Server Configuration
   PORT=3000
   NODE_ENV=development
   ```

5. **Start the development servers**
   
   Backend:
   ```bash
   cd backend
   npm run dev
   ```
   
   Frontend (in a new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

## 🏗️ Project Structure

```
AI-Exam-Prep-Coach/
├── backend/                 # Node.js/Express API server
│   ├── src/
│   │   ├── controllers/     # API route handlers
│   │   ├── services/        # Business logic and AI integration
│   │   ├── routes/          # Express routes
│   │   └── utils/           # Utility functions
│   ├── prompts/             # AI prompt templates
│   └── package.json
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── context/         # React context providers
│   │   └── utils/           # Frontend utilities
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Revision Planning
- `POST /generate-plan` - Generate personalized study plan
- `GET /syllabi` - List uploaded syllabi
- `POST /syllabi` - Upload syllabus content

### AI Explanations
- `POST /explain-topic` - Get AI explanation for a topic
- `POST /exam/chat-explain` - Context-aware explanations
- `POST /exam/today-focus` - Get today's focus recommendations

## 🎨 UI Components

### Core Components
- **RevisionPlan**: Displays the complete study schedule with progress tracking
- **TodaysFocus**: Shows daily study session with interactive checklists
- **ChatBox**: AI-powered explanation interface with multiple explanation types
- **SyllabusInput**: Form for entering syllabus content and exam details

### Features
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Elements**: Checkboxes, progress indicators, and hover effects
- **Modern UI**: Clean, gradient-based design with intuitive navigation
- **Accessibility**: Keyboard navigation and screen reader support

## 🤖 AI Integration

### Azure OpenAI
- Uses GPT models for intelligent content generation
- Structured prompts for consistent, high-quality responses
- Type-based explanations (concise, detailed, examples, practice, quick)
- Context-aware responses using syllabus information

### Prompt Engineering
- Modular prompt system with separate files for different functions
- Exam-oriented prompts focused on student success
- JSON-structured responses for reliable parsing
- Type-specific content adjustments

## 🛠️ Development

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

**Frontend:**
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests

### Code Style
- ESLint configuration for consistent code style
- Prettier for code formatting
- Modern JavaScript/React patterns
- Functional components with hooks

## 📱 Usage Guide

1. **Create Study Plan**
   - Enter your syllabus content
   - Set your exam date
   - Generate AI-powered revision plan

2. **Follow Daily Focus**
   - Check today's assigned topic
   - Complete interactive deliverables
   - Mark tasks as done

3. **Get AI Explanations**
   - Ask for topic explanations
   - Choose explanation type (quick, detailed, examples)
   - Review key concepts and practice questions

4. **Track Progress**
   - Monitor completed vs pending topics
   - View study timeline and milestones
   - Access recommended resources and study tips

## 🚀 Future Enhancements

The AI Exam Prep Coach has tremendous potential for expansion. Here are planned and potential features for future development:

### 📊 Advanced Analytics & Insights
- **Study Analytics Dashboard**: Detailed statistics on study time, completion rates, and performance trends
- **Learning Pattern Analysis**: AI-powered insights into optimal study times and methods for individual users
- **Progress Visualization**: Interactive charts and graphs showing study progress over time
- **Performance Predictions**: AI predictions of exam readiness based on current progress
- **Weak Area Detection**: Automatic identification of topics requiring more attention

### 🎯 Personalized Learning
- **Learning Style Adaptation**: Customize explanations based on visual, auditory, or kinesthetic learning preferences
- **Difficulty Adjustment**: Dynamic content difficulty based on user comprehension and performance
- **Personalized Mnemonics**: AI-generated memory aids tailored to individual learning patterns
- **Adaptive Question Generation**: Custom practice questions based on user's weak areas
- **Learning Path Optimization**: AI-optimized study sequences based on topic dependencies

### 🤝 Collaborative Features
- **Study Groups**: Create and join virtual study groups with shared plans and progress
- **Peer Comparison**: Anonymous benchmarking against other students preparing for similar exams
- **Study Buddy Matching**: AI-powered matching with compatible study partners
- **Group Challenges**: Gamified group study challenges and competitions
- **Collaborative Notes**: Shared note-taking and resource sharing within study groups

### 📱 Mobile & Accessibility
- **Mobile App**: Native iOS and Android applications with offline capabilities
- **Voice Integration**: Voice-activated study sessions and hands-free explanations
- **Accessibility Features**: Screen reader support, high contrast modes, and keyboard navigation
- **Offline Mode**: Download study materials for offline access during commutes
- **Push Notifications**: Smart reminders and motivational messages

### 🎮 Gamification & Motivation
- **Achievement System**: Badges and rewards for completing study milestones
- **Study Streaks**: Track consecutive study days with streak bonuses
- **Leaderboards**: Friendly competition with anonymized progress rankings
- **Virtual Study Pet**: Gamified companion that grows with study progress
- **Challenge Modes**: Time-based study challenges and speed learning games

### 🧠 Advanced AI Features
- **Multi-Modal Learning**: Integration with images, videos, and interactive content
- **Voice-to-Text Notes**: Convert spoken thoughts into organized study notes
- **Smart Summarization**: AI-powered summarization of lengthy study materials
- **Concept Mapping**: Automatic generation of visual concept maps and mind maps
- **Intelligent Tutoring**: One-on-one AI tutoring sessions with adaptive questioning

### 📚 Content & Integration
- **Textbook Integration**: Direct integration with popular textbooks and educational publishers
- **Video Content**: Curated educational videos and interactive multimedia content
- **Practice Exam Database**: Extensive database of past papers and practice questions
- **University Integration**: Direct integration with university LMS and course materials
- **Subject Expansion**: Support for more subjects beyond current capabilities

### 🔬 Assessment & Testing
- **Mock Exam Generator**: AI-generated full-length practice exams
- **Adaptive Testing**: Tests that adjust difficulty based on performance
- **Weakness Analysis**: Detailed analysis of incorrect answers with improvement suggestions
- **Confidence Tracking**: Monitor confidence levels for different topics
- **Exam Simulation**: Realistic exam environment simulation with time pressure

### 🌐 Advanced Scheduling
- **Calendar Integration**: Sync with Google Calendar, Outlook, and other calendar apps
- **Smart Scheduling**: AI-powered optimal study time recommendations
- **Break Optimization**: Scientifically-backed break scheduling for maximum retention
- **Multi-Exam Management**: Handle multiple concurrent exam preparations
- **Seasonal Adjustments**: Adapt schedules for holidays, breaks, and personal events

### 📈 Performance Optimization
- **Memory Retention Tracking**: Spaced repetition algorithms based on forgetting curves
- **Study Efficiency Metrics**: Measure and optimize study session effectiveness
- **Cognitive Load Management**: Balance study intensity to prevent burnout
- **Sleep & Health Integration**: Consider sleep patterns and health data for optimal scheduling
- **Stress Level Monitoring**: Track and manage study-related stress levels

### 🔧 Technical Enhancements
- **Multi-Language Support**: Support for multiple languages and international curricula
- **Advanced Search**: Semantic search across all study materials and notes
- **Export Capabilities**: Export plans, notes, and progress reports to various formats
- **API Integration**: Third-party integrations with educational tools and platforms
- **Advanced Security**: Enhanced data protection and privacy features

### 🎓 Institutional Features
- **Teacher Dashboard**: Tools for educators to monitor student progress
- **Institutional Analytics**: Aggregate insights for educational institutions
- **Curriculum Alignment**: Automatic alignment with official curriculum standards
- **Bulk Management**: Tools for managing multiple students or classes
- **Custom Branding**: White-label solutions for educational institutions

### 🌟 Experimental Features
- **VR/AR Study Environments**: Immersive virtual reality study spaces
- **Brain-Computer Interfaces**: Integration with EEG devices for attention monitoring
- **Biometric Integration**: Heart rate and stress monitoring during study sessions
- **AI Study Companion**: Advanced conversational AI for natural study discussions
- **Predictive Modeling**: Machine learning models for exam outcome prediction

### 🔄 Continuous Improvement
- **A/B Testing Framework**: Continuous optimization of features and user experience
- **User Feedback Loop**: Systematic collection and implementation of user suggestions
- **Machine Learning Pipeline**: Continuous improvement of AI models based on user data
- **Performance Monitoring**: Real-time monitoring and optimization of system performance
- **Scalability Enhancements**: Infrastructure improvements for handling larger user bases



**Contribution Welcome!** 🤝

We welcome contributions for any of these features. If you're interested in implementing any of these enhancements, please:
1. Create a feature proposal issue for discussion
2. Fork the repository and create a feature branch
3. Submit a pull request with your implementation

**Priority Features for Next Release:**
- Mobile responsiveness improvements
- Study analytics dashboard
- Mock exam generator
- Multi-language support
- Calendar integration



## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


## 🙏 Acknowledgments

- Built for hackathon competition
- Powered by Azure OpenAI
- React and Node.js ecosystem
- Tailwind CSS for styling

