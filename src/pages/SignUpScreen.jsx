import { Box, Typography, TextField, Button, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Mail, Lock, User } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const SignUpScreen = () => {
  const navigate = useNavigate()
  const theme = useTheme()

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
            sx={{
              fontWeight: 600,
              mb: 1,
              color: luminousTheme.colors.onSurface,
            }}
          >
            Create Account
          </Typography>
        </motion.div>

        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
        >
          <Typography
            variant="body1"
            sx={{
              color: luminousTheme.colors.onSurfaceVariant,
              mb: 4,
            }}
          >
            Start your AI-powered career journey today
          </Typography>
        </motion.div>

        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <TextField
              fullWidth
              label="Full Name"
              variant="outlined"
              InputProps={{
                startAdornment: <User size={20} style={{ marginRight: 8, color: luminousTheme.colors.onSurfaceVariant }} />,
              }}
            />
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <TextField
              fullWidth
              label="Email"
              variant="outlined"
              type="email"
              InputProps={{
                startAdornment: <Mail size={20} style={{ marginRight: 8, color: luminousTheme.colors.onSurfaceVariant }} />,
              }}
            />
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <TextField
              fullWidth
              label="Password"
              variant="outlined"
              type="password"
              InputProps={{
                startAdornment: <Lock size={20} style={{ marginRight: 8, color: luminousTheme.colors.onSurfaceVariant }} />,
              }}
            />
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={() => navigate('/onboarding')}
              endIcon={<ArrowRight size={20} />}
              sx={{
                py: 1.5,
                fontSize: '1rem',
                mt: 2,
                borderRadius: '8px',
              }}
            >
              Get Started
            </Button>
          </motion.div>
        </Box>
      </Box>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Box sx={{ textAlign: 'center', py: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Already have an account?{' '}
            <Typography
              component="span"
              onClick={() => navigate('/login')}
              sx={{
                color: luminousTheme.colors.primary,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Sign In
            </Typography>
          </Typography>
        </Box>
      </motion.div>
    </Box>
  )
}

export default SignUpScreen
