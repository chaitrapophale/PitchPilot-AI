import { Box, Typography, TextField, IconButton, useTheme } from '@mui/material'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Send, Bot, User } from 'lucide-react'
import { useState } from 'react'
import { luminousTheme } from '../styles/theme'

const AIMentorChat = () => {
  const navigate = useNavigate()
  const theme = useTheme()
  const [message, setMessage] = useState('')

  const messages = [
    { id: 1, text: 'Hello! I\'m your AI career mentor. How can I help you today?', sender: 'ai' },
    { id: 2, text: 'I want to improve my resume for software engineering roles.', sender: 'user' },
    { id: 3, text: 'Great! I can help you optimize your resume. Let me ask a few questions to get started.', sender: 'ai' },
  ]

  return (
    <Box
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: luminousTheme.colors.background,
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
          AI Mentor
        </Typography>
      </Box>

      {/* Messages */}
      <Box sx={{ flex: 1, p: 2, overflowY: 'auto' }}>
        {messages.map((msg, index) => (
          <motion.div
            key={msg.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            <Box
              sx={{
                display: 'flex',
                mb: 2,
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              {msg.sender === 'ai' && (
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: luminousTheme.colors.primary,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 1,
                  }}
                >
                  <Bot size={16} color="white" />
                </Box>
              )}
              <Box
                className={msg.sender === 'ai' ? 'ai-chat-bubble' : 'user-chat-bubble'}
                sx={{
                  maxWidth: '70%',
                  p: 1.5,
                  borderRadius: '16px',
                }}
              >
                <Typography variant="body2">{msg.text}</Typography>
              </Box>
              {msg.sender === 'user' && (
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: luminousTheme.colors.surfaceContainer,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ml: 1,
                  }}
                >
                  <User size={16} color={luminousTheme.colors.onSurface} />
                </Box>
              )}
            </Box>
          </motion.div>
        ))}
      </Box>

      {/* Input */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          backgroundColor: luminousTheme.colors.surfaceContainerLowest,
          borderTop: `1px solid ${luminousTheme.colors.outlineVariant}`,
        }}
      >
        <TextField
          fullWidth
          placeholder="Type your message..."
          variant="outlined"
          size="small"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          InputProps={{
            endAdornment: (
              <IconButton edge="end" color="primary">
                <Send size={20} />
              </IconButton>
            ),
          }}
        />
      </Box>
    </Box>
  )
}

export default AIMentorChat
