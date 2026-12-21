---
name: Serene Prestige
colors:
  surface: '#fbf9f8'
  surface-dim: '#dbd9d9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#eae8e7'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#434843'
  inverse-surface: '#303030'
  inverse-on-surface: '#f2f0f0'
  outline: '#737973'
  outline-variant: '#c3c8c1'
  surface-tint: '#4d6453'
  primary: '#061b0e'
  on-primary: '#ffffff'
  primary-container: '#1b3022'
  on-primary-container: '#819986'
  inverse-primary: '#b4cdb8'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#171815'
  on-tertiary: '#ffffff'
  tertiary-container: '#2b2c29'
  on-tertiary-container: '#94938f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d0e9d4'
  primary-fixed-dim: '#b4cdb8'
  on-primary-fixed: '#0b2013'
  on-primary-fixed-variant: '#364c3c'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e4e2dd'
  tertiary-fixed-dim: '#c8c6c2'
  on-tertiary-fixed: '#1b1c19'
  on-tertiary-fixed-variant: '#474744'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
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
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '400'
    lineHeight: '1.2'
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
  gutter-md: 32px
  margin-page: 64px
  stack-sm: 12px
  stack-md: 24px
---

## Brand & Style

The design system is centered on the intersection of **Minimalist Tranquility** and **Prestigious Hospitality**. It evokes a sense of "Quiet Luxury"—a space that feels both grounded in nature and elevated by impeccable service. 

The aesthetic is characterized by:
- **Cinematic Spaciousness:** Large, high-resolution imagery serves as the primary window into the retreat experience.
- **Meditative Rhythm:** Generous vertical whitespace enforces a slower, more intentional pace of consumption.
- **Architectural Precision:** A structural approach to layout that mirrors the permanence and elegance of high-end estate architecture.
- **Refined Materiality:** Subtle textures and soft color transitions that mimic natural light hitting high-quality interior surfaces.

## Colors

The palette is designed to induce calm while signifying prestige. 

- **Background (Tranquility):** `F9F7F2` (Warm Cream). This serves as the canvas, providing a softer, more organic feel than pure white.
- **Accents (Nature & Peace):** `1B3022` (Deep Forest Green). Used for typography, iconography, and key structural elements to ground the UI in nature.
- **CTAs (Spiritual Awakening):** `C5A059` (Burnt Gold). This metallic-inspired hue is reserved for primary actions and subtle highlights to denote premium quality and enlightenment.
- **Text:** Primary text should use the Deep Forest Green for high legibility with a natural tint; secondary text utilizes a muted version of this green or a neutral grey-brown.

## Typography

The typography pairings contrast the editorial elegance of **Playfair Display** with the modern utility of **Inter**.

- **Headlines:** Use Playfair Display for all major headings. Large display sizes should utilize tighter letter spacing to emphasize the serif's sophisticated character.
- **Body:** Inter provides a clean, neutral balance to the high-contrast headings. Generous line heights are required to maintain readability and a feeling of "breathability."
- **Labels:** Small labels and overlines should use Inter in uppercase with wide letter spacing (tracking) to denote status and categorization without cluttering the visual field.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Grid** hybrid that prioritizes vertical immersion.

- **Vertical Rhythm:** A "Meditative Pace" is achieved by using exceptionally large vertical gaps (`section-gap-v`) between major content blocks. This forces the user to focus on one piece of information at a time.
- **Grid:** A 12-column grid on desktop with wide 64px page margins. Elements often span the full width of the container or align to a central 8-column "reading lane."
- **Breakpoints:**
  - **Desktop (1440px+):** Full cinematic layouts with side-by-side asymmetric imagery and text.
  - **Tablet (768px - 1024px):** Margins reduce to 40px; section gaps decrease to 100px.
  - **Mobile (<768px):** Single-column stack; margins at 24px; section gaps at 60px.

## Elevation & Depth

To maintain a grounded, prestigious feel, this design system avoids heavy shadows or neon glows.

- **Surface Layers:** Depth is created through tonal variations of the cream background rather than shadows. Container backgrounds may shift slightly in saturation to indicate hierarchy.
- **Subtle Outlines:** A very thin (0.5px - 1px) border in Deep Forest Green at 10-15% opacity is used for card containers.
- **Shadows:** Only use "Ambient Shadows"—extremely diffused, long-range shadows with low opacity (3-5%) and a slight green tint to mimic natural outdoor lighting.
- **Image Treatment:** Use subtle "ken burns" zoom effects or soft fades for transitions to maintain the tranquil atmosphere.

## Shapes

The shape language is primarily **Structural and Sharp**, with ultra-subtle rounding to soften the edges just enough to feel welcoming.

- **Base Radius:** 4px (Soft) for buttons and input fields.
- **Card Containers:** Should maintain sharp 90-degree angles to reflect formal architectural elegance, but can use the 4px radius for a slightly "humanized" touch if they contain interactive elements.
- **Media:** Full-bleed images should always have 0px radius. In-set images can use the base 4px radius.

## Components

### Buttons & CTAs
- **Primary:** Burnt Gold background with white or cream text. No border. Soft 4px corners.
- **Secondary:** Ghost style with a Deep Forest Green outline (1px) and matching text.
- **Hover States:** Transition opacity or background saturation subtly; avoid aggressive color shifts.

### Cards
- **Refined Frame:** Cards use a 1px border in a muted green-grey. Large internal padding (at least 40px).
- **Typography Integration:** Card titles should be Playfair Display, with body text in Inter.

### Iconography
- **Line Art:** Icons must be thin-weight line art. 
- **Thematic Icons:** Use graceful hand gestures (e.g., Anjali Mudra, palms offering a lotus) or nature-inspired symbols (leaves, sun rays). All icons should be rendered in the primary Deep Forest Green.

### Input Fields
- Underline-style inputs or very lightly framed boxes. Labels remain persistent above the field in uppercase Inter.

### Lists & Navigation
- **Navigation:** Minimalist top bar with wide spacing between links. No heavy background; use a scroll-triggered translucent cream blur.
- **Lists:** Bullet points are replaced with custom Burnt Gold dots or minimalist icons.