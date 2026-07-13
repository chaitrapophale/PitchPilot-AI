import { Box, Typography, Button, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const WelcomeScreen = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 3,
        backgroundColor: luminousTheme.colors.background,
      }}
    >
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Box
            sx={{
              width: 180,
              height: 180,
              borderRadius: '50%',
              backgroundColor: luminousTheme.colors.primary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography
              variant="h1"
              sx={{
                color: luminousTheme.colors.onPrimary,
                fontWeight: 700,
                fontSize: '4rem',
              }}
            >
              P
            </Typography>
          </Box>
        </motion.div>
      </Box>

      <Box sx={{ width: '100%', maxWidth: 400, mb: 4 }}>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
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
            Welcome to PathPilot AI
          </Typography>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Typography
            variant="body1"
            align="center"
            sx={{
              color: luminousTheme.colors.onSurfaceVariant,
              mb: 4,
            }}
          >
            Your AI-powered career companion for personalized guidance, skill development, and job opportunities.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={() => navigate('/login')}
              endIcon={<ArrowRight size={20} />}
              sx={{
                py: 1.5,
                fontSize: '1rem',
                borderRadius: '8px',
              }}
            >
              Sign In
            </Button>
            <Button
              variant="outlined"
              size="large"
              fullWidth
              onClick={() => navigate('/signup')}
              sx={{
                py: 1.5,
                fontSize: '1rem',
                borderRadius: '8px',
              }}
            >
              Create Account
            </Button>
          </Box>
        </motion.div>
      </Box>
    </Box>
  )
}

export default WelcomeScreen
