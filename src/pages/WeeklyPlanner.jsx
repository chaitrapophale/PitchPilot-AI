import { Box, Typography, Card, CardContent, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Check } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const WeeklyPlanner = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const tasks = [
    { id: 1, day: 'Mon', task: 'Complete React course module 1', completed: true },
    { id: 2, day: 'Tue', task: 'Practice coding problems', completed: true },
    { id: 3, day: 'Wed', task: 'Update portfolio project', completed: false },
    { id: 4, day: 'Thu', task: 'Apply to 3 internships', completed: false },
    { id: 5, day: 'Fri', task: 'Schedule mock interview', completed: false },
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
          Weekly Planner
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            This Week's Goals
          </Typography>
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {tasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="career-card">
                <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: task.completed ? luminousTheme.colors.primary : luminousTheme.colors.outlineVariant,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                    }}
                  >
                    {task.completed && <Check size={16} color="white" />}
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
                      {task.task}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {task.day}
                    </Typography>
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

export default WeeklyPlanner
