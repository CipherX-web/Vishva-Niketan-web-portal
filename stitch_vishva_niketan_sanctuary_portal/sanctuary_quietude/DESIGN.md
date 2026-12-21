---
name: Sanctuary Quietude
colors:
  surface: '#fbf9f8'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#eae8e7'
  surface-container-highest: '#e3e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#434843'
  inverse-surface: '#303030'
  inverse-on-surface: '#f2f0f0'
  outline: '#737973'
  outline-variant: '#c3c8c1'
  surface-tint: '#4d6452'
  primary: '#061b0e'
  on-primary: '#ffffff'
  primary-container: '#1b3022'
  on-primary-container: '#819986'
  inverse-primary: '#b4cdb8'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fdd587'
  on-secondary-container: '#785a19'
  tertiary: '#171815'
  on-tertiary: '#ffffff'
  tertiary-container: '#2b2c29'
  on-tertiary-container: '#93938e'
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
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e3e2e2'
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
The brand personality is deeply rooted in **spiritual tranquility, mindfulness, and organic elegance**. It targets individuals seeking refuge, meditation, and inner peace. The emotional response is one of immediate deceleration—inducing a state of "soft fascination" through generous whitespace and a sophisticated, earth-toned palette.

The design style is a blend of **Editorial Minimalism** and **Modern Zen**. It leverages high-quality serif typography and cinematic imagery to create a premium, retreat-like atmosphere. The UI is intentionally "quiet," avoiding aggressive interactions in favor of smooth, meaningful transitions and a clear, hierarchical focus on content that supports reflection.

## Colors
The color palette is inspired by nature and traditional monastic life. 
- **Primary:** A deep, forest-toned "Evergreen Black" used for high-contrast text and key structural elements.
- **Secondary:** A warm "Saffron Gold" that serves as a spiritual accent color for icons, borders, and CTA highlights.
- **Backgrounds:** The system uses a "Bone White" (`#fbf9f8`) base instead of pure white to reduce eye strain and provide a warmer, more tactile feel.
- **Accents:** Muted olive and clay tones are used for secondary containers to provide subtle tonal separation without breaking the calm atmosphere.

## Typography
The typography strategy relies on the contrast between the authoritative, graceful **Playfair Display** (headlines) and the clean, utilitarian **Inter** (body/labels). 
- **Headlines:** Use serif for all emotional and structural titles. Larger displays should utilize negative letter-spacing for a sophisticated editorial look.
- **Body:** Use sans-serif with generous line-height (1.6) to ensure maximum readability and "breathability" in long-form text.
- **Labels:** Use uppercase tracking (10%) for section identifiers and navigation elements to distinguish them from reading text.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy with a maximum content width of 1440px. The "breathability" of the design is maintained through extreme vertical spacing (160px gaps between major sections).

- **Grid:** Use a 12-column grid for desktop with 32px gutters.
- **Bento Logic:** Complex informational sections (Facilities, Dining) use an asymmetric bento-box approach, mixing images and text containers with `rounded-xl` corners.
- **Mobile Adaptivity:** Breakpoints at 768px (Tablet) and 480px (Mobile). Horizontal margins shrink from 64px to 24px on mobile, and display text scales down to `headline-lg-mobile`.

## Elevation & Depth
Depth is conveyed primarily through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows. 
- **Surface Tiering:** Use `surface-container-lowest` for cards to pop against `surface` backgrounds. 
- **Borders:** Subtle `outline-variant` borders (1px) with low opacity (10-20%) define containers without creating visual noise.
- **Shadows:** When used (e.g., hover states on cards), they must be "Ambient Shadows"—extremely diffused (`shadow-lg`), low opacity, and tinted with the primary green to feel natural rather than digital.
- **Blur:** The navigation bar uses a `backdrop-blur-md` with 80% opacity to maintain a sense of environmental continuity as the user scrolls.

## Shapes
The shape language is primarily **Soft and Rectilinear**, reflecting structural architecture.
- **Default:** Most buttons and small elements use a subtle 0.125rem radius (`rounded-DEFAULT`).
- **Containers:** Informational cards and bento blocks use 0.5rem (`rounded-xl`) to feel modern yet grounded.
- **Specialty:** Ornamental elements, such as founder portraits, use `rounded-full` for a soft, organic contrast to the structured grid.

## Components
- **Buttons:** Primary buttons are solid `secondary` with `on-secondary` text. Secondary buttons are outlined in `secondary`. Both use `label-lg` typography.
- **Cards:** Accommodation cards use high-quality images with a slight zoom effect on hover. They include a subtle border and high-contrast headlines.
- **Bento Blocks:** Use high-contrast containers (e.g., `primary-container`) to anchor sections. These blocks should combine text and iconography (`Material Symbols Outlined`).
- **Icons:** Use `Material Symbols Outlined` with a light weight (300) to match the refinement of the Playfair Display typeface.
- **Input Fields:** Minimalist design with only a bottom border (`border-b`) and `body-md` placeholder text, emphasizing a "non-digital" feel.