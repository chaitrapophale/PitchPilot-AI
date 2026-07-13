import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { luminousTheme } from '../styles/theme'

const SplashScreen = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/welcome')
    }, 2000)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: luminousTheme.colors.primary,
      }}
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <Box
          sx={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            backgroundColor: luminousTheme.colors.surfaceContainerLowest,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 3,
          }}
        >
          <Typography
            variant="h2"
            sx={{
              color: luminousTheme.colors.primary,
              fontWeight: 700,
              fontSize: '2.5rem',
            }}
          >
            P
          </Typography>
        </Box>
      </motion.div>
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <Typography
          variant="h4"
          sx={{
            color: luminousTheme.colors.onPrimary,
            fontWeight: 600,
            letterSpacing: 1,
          }}
        >
          PathPilot AI
        </Typography>
      </motion.div>
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <Typography
          variant="body2"
          sx={{
            color: 'rgba(255,255,255,0.8)',
            mt: 1,
          }}
        >
          Your AI Career Companion
        </Typography>
      </motion.div>
    </Box>
  )
}

export default SplashScreen
