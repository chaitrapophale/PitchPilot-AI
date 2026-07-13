import { Box, Typography, Button, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Target, BookOpen, Briefcase } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const AIOnboarding = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const steps = [
    {
      icon: Target,
      title: 'Set Your Goals',
      description: 'Tell us about your career aspirations and we\'ll create a personalized roadmap.',
    },
    {
      icon: BookOpen,
      title: 'Skill Assessment',
      description: 'Identify your strengths and areas for improvement with our AI analysis.',
    },
    {
      icon: Briefcase,
      title: 'Find Opportunities',
      description: 'Discover internships and jobs tailored to your profile.',
    },
  ]

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        p: 3,
        backgroundColor: luminousTheme.colors.background,
      }}
    >
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h4"
            align="center"
            sx={{
              fontWeight: 600,
              mb: 1,
              color: luminousTheme.colors.onSurface,
            }}
          >
            Let's Get Started
          </Typography>
        </motion.div>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Typography
            variant="body1"
            align="center"
            sx={{
              color: luminousTheme.colors.onSurfaceVariant,
              mb: 4,
            }}
          >
            Your personalized career journey in 3 simple steps
          </Typography>
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
            >
              <Box
                className="glass-surface"
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  p: 2,
                  borderRadius: '16px',
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    backgroundColor: luminousTheme.colors.primary,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2,
                    flexShrink: 0,
                  }}
                >
                  <step.icon size={24} color="white" />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {step.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {step.description}
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Box>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={() => navigate('/dashboard')}
          endIcon={<ArrowRight size={20} />}
          sx={{
            py: 1.5,
            fontSize: '1rem',
            borderRadius: '8px',
          }}
        >
          Continue to Dashboard
        </Button>
      </motion.div>
    </Box>
  )
}

export default AIOnboarding
