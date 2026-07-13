import { Box, Typography, Card, CardContent, Button, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Folder, Plus, ExternalLink } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const PortfolioBuilder = () => {
  const navigate = useNavigate()
  const theme = useTheme()

  const projects = [
    {
      id: 1,
      title: 'E-commerce Website',
      description: 'Full-stack React application with Node.js backend',
      status: 'Published',
    },
    {
      id: 2,
      title: 'Mobile App Design',
      description: 'UI/UX design for a productivity app',
      status: 'Draft',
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
          Portfolio Builder
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            variant="contained"
            startIcon={<Plus size={20} />}
            fullWidth
            sx={{ mb: 3, borderRadius: '8px' }}
          >
            Add New Project
          </Button>
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="career-card">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '8px',
                        backgroundColor: `${luminousTheme.colors.primary}26`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mr: 2,
                      }}
                    >
                      <Folder size={24} color={luminousTheme.colors.primary} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {project.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {project.description}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button size="small" variant="outlined" sx={{ borderRadius: '8px' }}>
                          Edit
                        </Button>
                        <Button
                          size="small"
                          endIcon={<ExternalLink size={16} />}
                          sx={{ borderRadius: '8px' }}
                        >
                          View
                        </Button>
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

export default PortfolioBuilder
