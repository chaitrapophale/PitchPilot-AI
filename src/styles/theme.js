// Luminous Mentorship Design System Theme
// Based on the DESIGN.md specification

export const luminousTheme = {
  colors: {
    // Surface colors
    surface: '#f9f9ff',
    surfaceDim: '#cfdaf2',
    surfaceBright: '#f9f9ff',
    surfaceContainerLowest: '#ffffff',
    surfaceContainerLow: '#f0f3ff',
    surfaceContainer: '#e7eeff',
    surfaceContainerHigh: '#dee8ff',
    surfaceContainerHighest: '#d8e3fb',
    
    // On-surface colors
    onSurface: '#111c2d',
    onSurfaceVariant: '#41474e',
    
    // Inverse colors
    inverseSurface: '#263143',
    inverseOnSurface: '#ecf1ff',
    
    // Outline colors
    outline: '#71787f',
    outlineVariant: '#c1c7cf',
    
    // Primary colors
    primary: '#2b6389',
    onPrimary: '#ffffff',
    primaryContainer: '#8cc0eb',
    onPrimaryContainer: '#0d4f74',
    inversePrimary: '#98ccf8',
    
    // Secondary colors
    secondary: '#466272',
    onSecondary: '#ffffff',
    secondaryContainer: '#c6e4f7',
    onSecondaryContainer: '#4a6677',
    
    // Tertiary colors
    tertiary: '#6a5d45',
    onTertiary: '#ffffff',
    tertiaryContainer: '#cab89b',
    onTertiaryContainer: '#554832',
    
    // Error colors
    error: '#ba1a1a',
    onError: '#ffffff',
    errorContainer: '#ffdad6',
    onErrorContainer: '#93000a',
    
    // Fixed colors
    primaryFixed: '#cbe6ff',
    primaryFixedDim: '#98ccf8',
    onPrimaryFixed: '#001e30',
    onPrimaryFixedVariant: '#054b70',
    
    secondaryFixed: '#c9e7fa',
    secondaryFixedDim: '#adcbdd',
    onSecondaryFixed: '#001e2c',
    onSecondaryFixedVariant: '#2e4a5a',
    
    tertiaryFixed: '#f4e0c1',
    tertiaryFixedDim: '#d7c4a7',
    onTertiaryFixed: '#241a07',
    onTertiaryFixedVariant: '#52452f',
    
    // Background colors
    background: '#f9f9ff',
    onBackground: '#111c2d',
    surfaceVariant: '#d8e3fb',
  },
  
  typography: {
    displayLg: {
      fontFamily: 'Inter',
      fontSize: '48px',
      fontWeight: '700',
      lineHeight: '56px',
      letterSpacing: '-0.02em',
    },
    displayLgMobile: {
      fontFamily: 'Inter',
      fontSize: '32px',
      fontWeight: '700',
      lineHeight: '40px',
      letterSpacing: '-0.01em',
    },
    headlineLg: {
      fontFamily: 'Inter',
      fontSize: '32px',
      fontWeight: '600',
      lineHeight: '40px',
    },
    headlineLgMobile: {
      fontFamily: 'Inter',
      fontSize: '24px',
      fontWeight: '600',
      lineHeight: '32px',
    },
    titleLg: {
      fontFamily: 'Inter',
      fontSize: '22px',
      fontWeight: '500',
      lineHeight: '28px',
    },
    bodyLg: {
      fontFamily: 'Inter',
      fontSize: '18px',
      fontWeight: '400',
      lineHeight: '28px',
    },
    bodyMd: {
      fontFamily: 'Inter',
      fontSize: '16px',
      fontWeight: '400',
      lineHeight: '24px',
    },
    labelMd: {
      fontFamily: 'Inter',
      fontSize: '14px',
      fontWeight: '500',
      lineHeight: '20px',
      letterSpacing: '0.01em',
    },
    labelSm: {
      fontFamily: 'Inter',
      fontSize: '12px',
      fontWeight: '600',
      lineHeight: '16px',
    },
  },
  
  rounded: {
    sm: '0.25rem',
    DEFAULT: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    full: '9999px',
  },
  
  spacing: {
    base: '8px',
    xs: '4px',
    sm: '12px',
    md: '24px',
    lg: '40px',
    xl: '64px',
    gutter: '24px',
    marginMobile: '16px',
    marginDesktop: '48px',
    maxWidth: '1280px',
  },
}

// Glassmorphism utility
export const glassmorphism = {
  aiSurface: {
    backgroundColor: 'rgba(198, 228, 247, 0.6)', // secondaryContainer at 60% opacity
    backdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
  },
  modalSurface: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    backdropFilter: 'blur(20px)',
  },
}

// Elevation shadows
export const elevation = {
  level0: 'none',
  level1: '0 8px 32px rgba(30, 41, 59, 0.04)',
  level2: '0 4px 16px rgba(30, 41, 59, 0.08)',
  level3: '0 8px 32px rgba(30, 41, 59, 0.12)',
}