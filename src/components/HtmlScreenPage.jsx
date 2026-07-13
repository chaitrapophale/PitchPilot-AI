import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const getRouteForButton = (label) => {
  const normalized = label.toLowerCase()

  if (normalized.includes('get started')) return '/onboarding'
  if (normalized.includes('continue with google')) return '/dashboard'
  if (normalized.includes('continue with email')) return '/dashboard'
  if (normalized.includes('view career roadmap')) return '/roadmap'
  if (normalized.includes('view skill gap')) return '/skills'
  if (normalized.includes('view learning hub')) return '/learning'
  if (normalized.includes('chat with ai mentor')) return '/mentor'

  return null
}

const HtmlScreenPage = ({ src, title }) => {
  const iframeRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const frame = iframeRef.current

    if (!frame) return undefined

    let splashTimer = null

    const attachInteractions = () => {
      const documentRef = frame.contentDocument

      if (!documentRef) return

      if (src.includes('/splash_screen/')) {
        if (splashTimer) {
          window.clearTimeout(splashTimer)
        }

        splashTimer = window.setTimeout(() => {
          navigate('/welcome')
        }, 2200)
      }

      const buttons = Array.from(documentRef.querySelectorAll('button'))

      buttons.forEach((button) => {
        const label = (button.textContent || '').trim()
        const route = getRouteForButton(label)

        if (!route) return

        button.addEventListener('click', (event) => {
          event.preventDefault()
          event.stopPropagation()
          navigate(route)
        })
      })
    }

    if (frame.contentDocument?.readyState === 'complete') {
      attachInteractions()
    } else {
      frame.addEventListener('load', attachInteractions)
    }

    return () => {
      if (splashTimer) {
        window.clearTimeout(splashTimer)
      }
      frame.removeEventListener('load', attachInteractions)
    }
  }, [navigate, src])

  return (
    <div
      style={{
        minHeight: '100dvh',
        width: '100%',
        background: '#f9f9ff',
      }}
    >
      <iframe
        ref={iframeRef}
        title={title}
        src={src}
        style={{
          display: 'block',
          width: '100%',
          minHeight: '100dvh',
          border: 'none',
          background: '#f9f9ff',
        }}
      />
    </div>
  )
}

export default HtmlScreenPage
