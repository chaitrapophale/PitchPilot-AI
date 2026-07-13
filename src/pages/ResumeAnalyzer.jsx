import { Box, Typography, Card, CardContent, Button, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Upload, FileText, CheckCircle } from 'lucide-react'
import { luminousTheme } from '../styles/theme'

const ResumeAnalyzer = () => {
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
          Resume Analyzer
        </Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
            Upload Your Resume
          </Typography>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Card 
            className="career-card"
            sx={{ 
              mb: 3, 
              border: `2px dashed ${luminousTheme.colors.primary}` 
            }}
          >
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Upload size={48} color={luminousTheme.colors.primary} style={{ marginBottom: 16 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 500, mb: 1 }}>
                Drop your resume here
              </Typography>
              <Typography variant="body2" color="text.secondary">
                PDF, DOC, DOCX up to 10MB
              </Typography>
              <Button
                variant="contained"
                sx={{ mt: 2, borderRadius: '8px' }}
              >
                Choose File
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Analysis Results
          </Typography>
        </motion.div>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Card className="career-card">
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckCircle size={20} color={luminousTheme.colors.primary} style={{ marginRight: 8 }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    Overall Score: 85%
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Your resume is well-structured and highlights your key skills effectively.
                </Typography>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card className="career-card">
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Suggestions
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  • Add more quantifiable achievements<br />
                  • Include relevant keywords for your target role<br />
                  • Consider adding a projects section
                </Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Box>
      </Box>
    </Box>
  )
}

export default ResumeAnalyzer
