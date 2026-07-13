import { Box, Typography, Card, CardContent, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Target, CheckCircle, Circle } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const CareerRoadmap = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const roadmapSteps = [
    { title: 'Complete Profile', status: 'completed', date: 'Jan 15, 2024' },
    { title: 'Skill Assessment', status: 'completed', date: 'Jan 20, 2024' },
    { title: 'Learning Path', status: 'in-progress', date: 'In Progress' },
    { title: 'Portfolio Project', status: 'pending', date: 'Upcoming' },
    { title: 'Job Applications', status: 'pending', date: 'Upcoming' },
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
          Career Roadmap
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Your Path to Software Engineer
          </Typography>
        </motion.div>

        <Box sx={{ position: 'relative', pl: 3 }}>
          {roadmapSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Box sx={{ display: 'flex', mb: 3 }}>
                <Box
                  sx={{
                    position: 'absolute',
                    left: 0,
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor:
                      step.status === 'completed'
                        ? luminousTheme.colors.primary
                        : step.status === 'in-progress'
                        ? luminousTheme.colors.tertiary
                        : luminousTheme.colors.outlineVariant,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mt: 0.5,
                  }}
                >
                  {step.status === 'completed' ? (
                    <CheckCircle size={16} color="white" />
                  ) : (
                    <Circle size={16} color={step.status === 'in-progress' ? 'white' : luminousTheme.colors.onSurfaceVariant} />
                  )}
                </Box>
                <Box sx={{ ml: 4 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                    {step.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {step.date}
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export default CareerRoadmap
