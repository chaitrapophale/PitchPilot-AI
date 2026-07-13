import { Box, Typography, Card, CardContent, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bell, Briefcase, BookOpen, MessageCircle } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const Notifications = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const notifications = [
    {
      id: 1,
      title: 'New internship match!',
      description: 'Google has a new software engineering internship that matches your profile',
      time: '2 hours ago',
      icon: Briefcase,
      color: luminousTheme.colors.primary,
    },
    {
      id: 2,
      title: 'Course recommendation',
      description: 'Based on your interests, we recommend "Advanced React Patterns"',
      time: '1 day ago',
      icon: BookOpen,
      color: luminousTheme.colors.secondary,
    },
    {
      id: 3,
      title: 'AI Mentor response',
      description: 'Your career mentor has responded to your question',
      time: '2 days ago',
      icon: MessageCircle,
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
          p: 2,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: luminousTheme.colors.primary,
          color: luminousTheme.colors.onPrimary,
        }}
      >
        <ArrowLeft
          size={24}
          style={{ cursor: 'pointer' }}
          onClick={() => navigate('/dashboard')}
        />
        <Typography variant="h6" sx={{ fontWeight: 600, ml: 2 }}>
          Notifications
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {notifications.map((notification, index) => (
            <motion.div
              key={notification.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="career-card">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '8px',
                        backgroundColor: `${notification.color}26`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mr: 2,
                      }}
                    >
                      <notification.icon size={20} color={notification.color} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {notification.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        {notification.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {notification.time}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export default Notifications
