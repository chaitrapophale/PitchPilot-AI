import { Box, Typography, Card, CardContent, useTheme, useMediaQuery } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Target, BookOpen, Briefcase, MessageCircle, FileText, Calendar, BarChart3, Bell, User } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const Dashboard = () => {
  const navigate = useNavigate()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const features = [
    {
      icon: Target,
      title: 'Career Roadmap',
      description: 'Personalized career path',
      path: '/roadmap',
      color: luminousTheme.colors.primary,
    },
    {
      icon: BookOpen,
      title: 'Learning Hub',
      description: 'Skill development courses',
      path: '/learning',
      color: luminousTheme.colors.secondary,
    },
    {
      icon: Briefcase,
      title: 'Internship Finder',
      description: 'Find your dream job',
      path: '/internships',
      color: luminousTheme.colors.tertiary,
    },
    {
      icon: MessageCircle,
      title: 'AI Mentor',
      description: 'Chat with your AI guide',
      path: '/mentor',
      color: luminousTheme.colors.primaryContainer,
    },
    {
      icon: FileText,
      title: 'Resume Analyzer',
      description: 'Improve your resume',
      path: '/resume',
      color: luminousTheme.colors.secondaryContainer,
    },
    {
      icon: Calendar,
      title: 'Weekly Planner',
      description: 'Plan your week',
      path: '/planner',
      color: luminousTheme.colors.primary,
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Track your progress',
      path: '/analytics',
      color: luminousTheme.colors.secondary,
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Stay updated',
      path: '/notifications',
      color: luminousTheme.colors.tertiary,
    },
  ]

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: luminousTheme.colors.background,
        pb: 3,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 3,
          backgroundColor: luminousTheme.colors.primary,
          color: luminousTheme.colors.onPrimary,
        }}
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            PathPilot AI
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
            Your AI Career Companion
          </Typography>
        </motion.div>
      </Box>

      {/* Welcome Section */}
      <Box sx={{ p: 3 }}>
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 500, mb: 2 }}>
            Good morning, Alex! 👋
          </Typography>
        </motion.div>

        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Ready to advance your career today?
          </Typography>
        </motion.div>

        {/* Progress Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card 
            sx={{ 
              mb: 3,
              borderRadius: '24px',
              boxShadow: '0 8px 32px rgba(30, 41, 59, 0.04)',
            }}
          >
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Overall Progress
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box 
                  className="progress-track"
                  sx={{ flex: 1 }}
                >
                  <Box
                    className="progress-fill"
                    sx={{
                      width: '65%',
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  65%
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </motion.div>

        {/* Features Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
            gap: 2,
          }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.05, duration: 0.5 }}
            >
              <Card
                className="career-card"
                sx={{
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    transition: 'transform 0.2s',
                  },
                }}
                onClick={() => navigate(feature.path)}
              >
                <CardContent sx={{ p: 2, textAlign: 'center' }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      backgroundColor: `${feature.color}26`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 1,
                      mx: 'auto',
                    }}
                  >
                    <feature.icon size={24} color={feature.color} />
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export default Dashboard
