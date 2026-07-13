import { Box, Typography, Card, CardContent, Avatar, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, MapPin, Edit } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const Profile = () => {
  const navigate = useNavigate()
  const theme = useTheme()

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
          Profile
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="career-card" sx={{ mb: 3 }}>
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  mx: 'auto',
                  mb: 2,
                  backgroundColor: luminousTheme.colors.primary,
                  fontSize: '2rem',
                }}
              >
                A
              </Avatar>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Alex Johnson
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Software Engineering Student
              </Typography>
            </CardContent>
          </Card>
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Card className="career-card">
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Mail size={20} style={{ marginRight: 12, color: luminousTheme.colors.onSurfaceVariant }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body2">alex.johnson@university.edu</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Card className="career-card">
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Phone size={20} style={{ marginRight: 12, color: luminousTheme.colors.onSurfaceVariant }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Phone
                    </Typography>
                    <Typography variant="body2">+1 (555) 123-4567</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Card className="career-card">
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <MapPin size={20} style={{ marginRight: 12, color: luminousTheme.colors.onSurfaceVariant }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Location
                    </Typography>
                    <Typography variant="body2">San Francisco, CA</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Box>
      </Box>
    </Box>
  )
}

export default Profile
