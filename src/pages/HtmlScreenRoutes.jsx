import { Routes, Route, Navigate } from 'react-router-dom'
import HtmlScreenPage from '../components/HtmlScreenPage.jsx'
import LoginScreen from './LoginScreen.jsx'
import SignUpScreen from './SignUpScreen.jsx'
import Analytics from './Analytics.jsx'
import Notifications from './Notifications.jsx'
import Profile from './Profile.jsx'
import Settings from './Settings.jsx'
import PortfolioBuilder from './PortfolioBuilder.jsx'

const screenList = [
  { path: '/', title: 'Splash Screen', src: '/screens/splash_screen/code.html' },
  { path: '/welcome', title: 'Welcome Screen', src: '/screens/code.html' },
  { path: '/onboarding', title: 'AI Onboarding', src: '/screens/ai_onboarding/code.html' },
  { path: '/dashboard', title: 'Dashboard', src: '/screens/ai_dashboard/code.html' },
  { path: '/roadmap', title: 'Career Roadmap', src: '/screens/career_roadmap/code.html' },
  { path: '/mentor', title: 'AI Mentor Chat', src: '/screens/ai_mentor_chat/code.html' },
  { path: '/resume', title: 'Resume Analyzer', src: '/screens/resume_analyzer/code.html' },
  { path: '/internships', title: 'Internship Finder', src: '/screens/internship_finder/code.html' },
  { path: '/learning', title: 'Learning Hub', src: '/screens/learning_hub/code.html' },
  { path: '/planner', title: 'Weekly Planner', src: '/screens/weekly_planner/code.html' },
  { path: '/interview', title: 'Mock Interview', src: '/screens/mock_interview/code.html' },
  { path: '/skills', title: 'Skill Gap Analysis', src: '/screens/skill_gap_analysis/code.html' },
  { path: '/luminous', title: 'Luminous Mentorship', src: '/screens/code.html' },
]

const HtmlScreenRoutes = () => {
  return (
    <Routes>
      {screenList.map((screen) => (
        <Route
          key={screen.path}
          path={screen.path}
          element={<HtmlScreenPage src={screen.src} title={screen.title} />}
        />
      ))}

      <Route path="/login" element={<LoginScreen />} />
      <Route path="/signup" element={<SignUpScreen />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/portfolio" element={<PortfolioBuilder />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default HtmlScreenRoutes
