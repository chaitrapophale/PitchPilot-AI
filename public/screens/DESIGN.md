---
name: Luminous Mentorship
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf2'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eeff'
  surface-container-high: '#dee8ff'
  surface-container-highest: '#d8e3fb'
  on-surface: '#111c2d'
  on-surface-variant: '#41474e'
  inverse-surface: '#263143'
  inverse-on-surface: '#ecf1ff'
  outline: '#71787f'
  outline-variant: '#c1c7cf'
  surface-tint: '#2b6389'
  primary: '#2b6389'
  on-primary: '#ffffff'
  primary-container: '#8cc0eb'
  on-primary-container: '#0d4f74'
  inverse-primary: '#98ccf8'
  secondary: '#466272'
  on-secondary: '#ffffff'
  secondary-container: '#c6e4f7'
  on-secondary-container: '#4a6677'
  tertiary: '#6a5d45'
  on-tertiary: '#ffffff'
  tertiary-container: '#cab89b'
  on-tertiary-container: '#554832'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cbe6ff'
  primary-fixed-dim: '#98ccf8'
  on-primary-fixed: '#001e30'
  on-primary-fixed-variant: '#054b70'
  secondary-fixed: '#c9e7fa'
  secondary-fixed-dim: '#adcbdd'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#2e4a5a'
  tertiary-fixed: '#f4e0c1'
  tertiary-fixed-dim: '#d7c4a7'
  on-tertiary-fixed: '#241a07'
  on-tertiary-fixed-variant: '#52452f'
  background: '#f9f9ff'
  on-background: '#111c2d'
  surface-variant: '#d8e3fb'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1280px
---

## Brand & Style
The brand personality is an "Intellectual Companion"—a fusion of high-utility systematic organization (Notion), gamified progress (Duolingo), and conversational intelligence (ChatGPT). The visual direction is **Futuristic Minimalism** with a **Glassmorphic** touch. It aims to reduce the anxiety of career planning by using a calming, "warm-tech" aesthetic.

The UI avoids the cold, clinical nature of traditional SaaS by utilizing a palette of soft pastels and organic depth. It feels premium and high-end, yet remains approachable through rounded geometry and spacious layouts. Interactive elements should feel light and reactive, evoking a sense of effortless guidance.

## Colors
The palette is centered on a "Warm Cream" foundation to differentiate from the standard white/blue tech aesthetic. 

- **Primary Accent (#8CC0EB):** Used for critical paths, primary buttons, and active progress indicators.
- **Secondary Accent (#BFDDF0):** Reserved for AI-driven components, chat bubbles, and background fills for secondary interactive zones.
- **Backgrounds:** The primary surface is `#FFF9D2`. Secondary surfaces (cards and containers) use `#FFEBCC` to create a soft, monochromatic depth without harsh contrast.
- **Status Colors:** Standard functional colors are slightly desaturated to maintain the pastel harmony while ensuring accessibility.

## Typography
This design system utilizes **Inter** for its systematic clarity and modern "tech" feel. To maintain the premium aesthetic, tracking is slightly tightened on large displays and loosened on labels. 

Headlines should use a semi-bold or bold weight to provide structural grounding against the soft color palette. Body text relies on a generous line height (1.5x) to ensure the interface feels airy and readable during long career-mentoring sessions. Small labels and "eyebrow" text should use the `label-sm` style with a slight uppercase treatment for hierarchical distinction.

## Layout & Spacing
The layout follows a **Fluid Grid** philosophy with a maximum container width of 1280px. 

- **Desktop:** A 12-column grid with 24px gutters. Content is centered with 48px outer margins.
- **Mobile:** A 4-column grid with 16px gutters and margins.
- **Rhythm:** Use an 8px base unit. Components should prioritize `md` (24px) padding to maintain the "spacious" brand promise. Vertical stack spacing between cards should favor larger gaps (`lg`) to allow the glassmorphic effects and soft shadows to breathe.

## Elevation & Depth
Depth is created through a mix of **Tonal Layering** and **Glassmorphism**. 

1.  **Level 0 (Base):** The Primary Background (`#FFF9D2`).
2.  **Level 1 (Cards):** Secondary Background (`#FFEBCC`) with a very soft, diffused shadow: `0 8px 32px rgba(30, 41, 59, 0.04)`.
3.  **Level 2 (AI/Interactive):** Glassmorphic surfaces using the Secondary Accent (`#BFDDF0`) at 60% opacity with a 12px backdrop blur. These should have a subtle 1px white inner border (0.3 opacity) to simulate light catching the edge of the "glass."
4.  **Level 3 (Modals/Overlays):** Pure white or `#FFFFFF` at 80% opacity with a 20px backdrop blur and a more pronounced shadow to indicate focus.

## Shapes
The shape language is highly organic and approachable. Standard UI elements (buttons, inputs) use a 0.5rem (8px) radius. However, the primary "Career Cards" and "Mentor Modules" must use a significantly larger radius—**18px to 24px**—to create the friendly, soft aesthetic requested. This creates a "nested" look where smaller components sit inside large, pill-like containers.

## Components
- **Buttons:** Primary buttons use the Primary Accent (`#8CC0EB`) with white text and a subtle 4px vertical offset shadow. They should have a gentle "scale-down" animation (0.98) on tap. Secondary buttons use a transparent fill with a 1.5px border of the Primary Accent.
- **Cards:** The signature component of the system. Cards feature a 24px corner radius, a light tint of the Secondary Background, and no border. AI-specific cards use the Glassmorphic treatment described in the Elevation section.
- **Inputs:** Fields should be semi-transparent white with a 1px border of the Divider color. On focus, the border transitions to the Primary Accent with a soft glow effect.
- **Progress Bars:** Thicker, rounded tracks (12px height) using the Secondary Accent as the track and the Primary Accent as the fill. 
- **Chips:** Small, pill-shaped tags used for career categories or skills. They should use a low-opacity version of the Primary Accent with `#1E293B` text.
- **AI Chat Bubbles:** The AI's messages should appear in the Glassmorphic style, while the student's messages appear as solid Primary Accent blocks to clearly distinguish the "mentor" from the "user."