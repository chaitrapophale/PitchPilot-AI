 import { Box, Typography, Card, CardContent, Switch, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bell, Moon, Shield, HelpCircle, LogOut } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const Settings = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const settings = [
    { title: 'Notifications', icon: Bell, type: 'switch' },
    { title: 'Dark Mode', icon: Moon, type: 'switch' },
    { title: 'Privacy', icon: Shield, type: 'link' },
    { title: 'Help & Support', icon: HelpCircle, type: 'link' },
    { title: 'Sign Out', icon: LogOut, type: 'action' },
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
          Settings
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {settings.map((setting, index) => (
            <motion.div
              key={setting.title}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
            >
              <Card className="career-card">
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <setting.icon size={20} style={{ marginRight: 12, color: luminousTheme.colors.onSurfaceVariant }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                      {setting.title}
                    </Typography>
                  </Box>
                  {setting.type === 'switch' && <Switch />}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

export default Settings
