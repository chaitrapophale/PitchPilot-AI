import { Box, Typography, Card, CardContent, TextField, Chip, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Search, MapPin, Clock } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const InternshipFinder = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const internships = [
    {
      id: 1,
      title: 'Software Engineering Intern',
      company: 'Google',
      location: 'Mountain View, CA',
      duration: '3 months',
      tags: ['Remote', 'Full-time'],
    },
    {
      id: 2,
      title: 'Product Design Intern',
      company: 'Microsoft',
      location: 'Redmond, WA',
      duration: '6 months',
      tags: ['Hybrid', 'Part-time'],
    },
    {
      id: 3,
      title: 'Data Science Intern',
      company: 'Amazon',
      location: 'Seattle, WA',
      duration: '3 months',
      tags: ['On-site', 'Full-time'],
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
          Internship Finder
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
            placeholder="Search internships..."
            variant="outlined"
            size="small"
            InputProps={{
              startAdornment: <Search size={20} style={{ marginRight: 8, color: luminousTheme.colors.onSurfaceVariant }} />,
            }}
            sx={{ mb: 3 }}
          />
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {internships.map((internship, index) => (
            <motion.div
              key={internship.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="career-card">
                <CardContent>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {internship.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {internship.company}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mb: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <MapPin size={16} style={{ marginRight: 4, color: luminousTheme.colors.onSurfaceVariant }} />
                      <Typography variant="caption">{internship.location}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Clock size={16} style={{ marginRight: 4, color: luminousTheme.colors.onSurfaceVariant }} />
                      <Typography variant="caption">{internship.duration}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {internship.tags.map((tag) => (
                      <span key={tag} className="chip">{tag}</span>
                    ))}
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

export default InternshipFinder
