import { Box, Typography, Card, CardContent, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, BarChart3, TrendingUp, TrendingDown } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const SkillGapAnalysis = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const skills = [
    { name: 'JavaScript', level: 85, trend: 'up' },
    { name: 'React', level: 70, trend: 'up' },
    { name: 'Node.js', level: 45, trend: 'down' },
    { name: 'UI/UX Design', level: 60, trend: 'up' },
    { name: 'System Design', level: 30, trend: 'down' },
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
          Skill Gap Analysis
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Your Skill Assessment
          </Typography>
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="career-card">
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {skill.name}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {skill.trend === 'up' ? (
                        <TrendingUp size={16} color={luminousTheme.colors.primary} />
                      ) : (
                        <TrendingDown size={16} color={luminousTheme.colors.error} />
                      )}
                      <Typography variant="body2" sx={{ ml: 0.5 }}>
                        {skill.level}%
                      </Typography>
                    </Box>
                  </Box>
                  <Box className="progress-track" sx={{ height: 8 }}>
                    <Box
                      className="progress-fill"
                      sx={{
                        width: `${skill.level}%`,
                      }}
                    />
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

export default SkillGapAnalysis
