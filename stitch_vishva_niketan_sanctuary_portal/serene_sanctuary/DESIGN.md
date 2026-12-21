---
name: Serene Sanctuary
colors:
  surface: '#f6fbf3'
  surface-dim: '#d7dbd4'
  surface-bright: '#f6fbf3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f5ee'
  surface-container: '#ebefe8'
  surface-container-high: '#e5e9e2'
  surface-container-highest: '#dfe4dd'
  on-surface: '#181d19'
  on-surface-variant: '#434843'
  inverse-surface: '#2d322d'
  inverse-on-surface: '#eef2eb'
  outline: '#737972'
  outline-variant: '#c3c8c1'
  surface-tint: '#4d6452'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#0a2012'
  on-primary-container: '#728a77'
  inverse-primary: '#b4cdb8'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fdd587'
  on-secondary-container: '#785a19'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1c19'
  on-tertiary-container: '#848480'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cfe9d3'
  primary-fixed-dim: '#b4cdb8'
  on-primary-fixed: '#0a2012'
  on-primary-fixed-variant: '#364c3c'
  secondary-fixed: '#ffdea3'
  secondary-fixed-dim: '#e8c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5c4200'
  tertiary-fixed: '#e4e2dd'
  tertiary-fixed-dim: '#c7c6c1'
  on-tertiary-fixed: '#1b1c19'
  on-tertiary-fixed-variant: '#464743'
  background: '#f6fbf3'
  on-background: '#181d19'
  surface-variant: '#dfe4dd'
  surface-cream: '#fbf9f8'
  surface-muted: '#efeded'
  on-surface-subtle: '#737973'
  accent-gold: '#c5a059'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  section-gap-v: 160px
  content-gap-v: 80px
  margin-page: 64px
  gutter-md: 32px
  stack-md: 24px
  stack-sm: 12px
---

## Brand & Style
The brand personality is contemplative, prestigious, and restorative. It targets an audience seeking high-end mindfulness, spiritual retreat, and a deep connection with nature. 

The design style is **Minimalist with a Luxury Editorial influence**. It emphasizes heavy whitespace, large-scale high-contrast serif typography, and a "breathable" layout. The aesthetic relies on natural textures from high-quality photography and a restrained, organic color palette to evoke a sense of quiet luxury and environmental harmony.

## Colors
The palette is rooted in a "Forest & Earth" theme. 
- **Primary:** A deep, near-black forest green used for main titles and grounding elements.
- **Secondary:** An earthy ochre/gold used for calls to action, active states, and decorative icons.
- **Neutral:** A range of warm greys and creams that prevent the interface from feeling clinical.
- **Backgrounds:** Primarily uses `surface-cream` (#fbf9f8) to provide a warmer, more organic feel than pure white.

## Typography
The system uses a classic Serif/Sans-Serif pairing. 
- **Playfair Display** provides an authoritative, literary, and premium feel for headlines. Large display sizes should use negative letter spacing to maintain tension.
- **Inter** is used for body copy and labels to ensure maximum legibility and a modern, functional touch. 
- **Labels** are always uppercase with generous tracking (0.1em) to denote a "gallery" or "boutique" aesthetic.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy within a max-width container (typically 1440px or 1536px), centered on the viewport. 

- **Vertical Rhythm:** Extremely generous vertical spacing (`section-gap-v`) is used to separate distinct narrative beats, forcing the user to slow down and "breathe."
- **Mobile Adaptivity:** Breakpoints at 768px (Tablet) and 1024px (Desktop). On mobile, `margin-page` reduces to 24px, and vertical gaps compress by 40-50%.
- **Content Alignment:** Text is predominantly centered for emotional or introductory sections, switching to a structured 2-column grid for informational lists and cards.

## Elevation & Depth
Depth is created through **Tonal Layering** and **Ambient Map Overlays** rather than traditional shadows.
- **Surfaces:** Use subtle shifts between `#fbf9f8` (base) and `#f5f3f3` (container low) to define areas.
- **Glassmorphism:** The navigation bar utilizes a high-blur backdrop (`backdrop-blur-md`) with 80% opacity to maintain context while scrolling.
- **Overlays:** Hero sections use a `primary/30` mix-blend-multiply overlay on imagery to ensure white text remains legible while maintaining the moody green brand tone.
- **Shadows:** Only used sparingly for high-consequence floating elements (like Modals), using a very soft, tinted shadow: `rgba(6,27,14,0.05)`.

## Shapes
The shape language is **Structured and Architectural**.
- **Corner Radius:** A "Soft" approach is used sparingly. Default buttons and containers use a subtle `0.125rem` (2px) radius to maintain a sense of precision and stone-like permanence.
- **Full Rounds:** Only used for small decorative icons or specific image treatments to provide organic contrast to the otherwise rectilinear grid.
- **Dividers:** Horizontal lines are thin (`1px`) and use low-contrast colors (`outline-variant`) to subtly organize content without creating hard visual breaks.

## Components
- **Buttons:** Primary buttons are rectangular with minimal rounding. They feature uppercase text with high tracking. Hover states should slightly reduce opacity or shift background color to a darker tonal variant.
- **Inquiry Fields:** Use an "Underline" style for inputs rather than boxed fields to maintain the minimalist, airy aesthetic. Labels should float or disappear on focus.
- **Cards:** Cards should not have visible borders or heavy shadows. Instead, use image-first layouts with generous padding and internal vertical stacks for text.
- **Event Lists:** Use thin dividers and clear typographic hierarchy. Interactive rows should have a subtle background hover effect (`surface-container-lowest`).
- **Icons:** Use "Material Symbols Outlined" with a light weight (300) to match the thin-stroke aesthetic of the typography.