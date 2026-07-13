import { Box, Typography, Card, CardContent, TextField, Chip, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, BookOpen, PlayCircle } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const LearningHub = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const courses = [
    {
      id: 1,
      title: 'React Fundamentals',
      description: 'Learn the basics of React development',
      progress: 65,
      duration: '4 hours',
    },
    {
      id: 2,
      title: 'UI/UX Design Principles',
      description: 'Master design thinking and prototyping',
      progress: 30,
      duration: '6 hours',
    },
    {
      id: 3,
      title: 'Data Structures & Algorithms',
      description: 'Essential coding interview preparation',
      progress: 0,
      duration: '12 hours',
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
          Learning Hub
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <TextField
            fullWidth
            placeholder="Search courses..."
            variant="outlined"
            size="small"
            InputProps={{
              startAdornment: <Search size={20} style={{ marginRight: 8, color: luminousTheme.colors.onSurfaceVariant }} />,
            }}
            sx={{ mb: 3 }}
          />
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="career-card">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '8px',
                        backgroundColor: `${luminousTheme.colors.primary}26`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mr: 2,
                      }}
                    >
                      <BookOpen size={20} color={luminousTheme.colors.primary} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {course.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {course.description}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span className="chip">{course.duration}</span>
                        <Box className="progress-track" sx={{ flex: 1 }}>
                          <Box
                            className="progress-fill"
                            sx={{
                              width: `${course.progress}%`,
                            }}
                          />
                        </Box>
                        <Typography variant="caption">{course.progress}%</Typography>
                      </Box>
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

export default LearningHub
