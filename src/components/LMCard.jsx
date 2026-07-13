import { Card, CardContent } from '@mui/material'
import { luminousTheme } from '../styles/theme'

// Career Card - Large radius for friendly, soft aesthetic
export const CareerCard = ({ children, sx, ...props }) => {
  return (
    <Card
      sx={{
        borderRadius: '24px',
        boxShadow: '0 8px 32px rgba(30, 41, 59, 0.04)',
        border: 'none',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Card>
  )
}

// AI Card - Glassmorphic style for AI-driven components
export const AICard = ({ children, sx, ...props }) => {
  return (
    <Card
      className="glass-surface"
      sx={{
        borderRadius: '16px',
        boxShadow: '0 4px 16px rgba(30, 41, 59, 0.08)',
        ...sx,
      }}
      {...props}
    >
      {children}
    </Card>
  )
}

// Chip - Small, pill-shaped tags for career categories or skills
export const Chip = ({ label, sx, ...props }) => {
  return (
    <span
      className="chip"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px 12px',
        borderRadius: '9999px',
        backgroundColor: 'rgba(140, 192, 235, 0.15)',
        color: '#1e293b',
        fontSize: '12px',
        fontWeight: 600,
        ...sx,
      }}
      {...props}
    >
      {label}
    </span>
  )
}

// Progress Track - Thick, rounded track
export const ProgressTrack = ({ value, sx, ...props }) => {
  return (
    <div
      className="progress-track"
      style={{
        height: '12px',
        backgroundColor: luminousTheme.colors.secondaryContainer,
        borderRadius: '6px',
        overflow: 'hidden',
        ...sx,
      }}
      {...props}
    >
      <div
        className="progress-fill"
        style={{
          width: `${value}%`,
          height: '100%',
          backgroundColor: luminousTheme.colors.primary,
          borderRadius: '6px',
        }}
      />
    </div>
  )
}

export default { CareerCard, AICard, Chip, ProgressTrack }