---
name: Heritage Pixel
colors:
  surface: '#fbf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fbf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae8e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#5a403e'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#8e706d'
  outline-variant: '#e2beba'
  surface-tint: '#b52424'
  primary: '#8f000d'
  on-primary: '#ffffff'
  primary-container: '#b22222'
  on-primary-container: '#ffc8c2'
  inverse-primary: '#ffb4ac'
  secondary: '#705d00'
  on-secondary: '#ffffff'
  secondary-container: '#fcd400'
  on-secondary-container: '#6e5c00'
  tertiary: '#564122'
  on-tertiary: '#ffffff'
  tertiary-container: '#6f5837'
  on-tertiary-container: '#f0d0a6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ac'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#92030f'
  secondary-fixed: '#ffe16d'
  secondary-fixed-dim: '#e9c400'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#544600'
  tertiary-fixed: '#feddb3'
  tertiary-fixed-dim: '#e1c299'
  on-tertiary-fixed: '#281801'
  on-tertiary-fixed-variant: '#584324'
  background: '#fbf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  headline-lg:
    fontFamily: beVietnamPro
    fontSize: 32px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-md:
    fontFamily: beVietnamPro
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: beVietnamPro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: beVietnamPro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.4'
  document-text:
    fontFamily: Courier Prime
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: beVietnamPro
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1rem
spacing:
  pixel-unit: 4px
  gutter: 16px
  margin-sm: 8px
  margin-md: 24px
  margin-lg: 48px
---

## Brand & Style

This design system is built to evoke the solemnity, resilience, and patriotic fervor of the 1945 Vietnamese Independence movement. It blends a **2D Pixel Art** aesthetic with the graphic language of mid-century Vietnamese revolutionary posters. 

The emotional response should be one of historical immersion and urgency. By combining the "raw" feeling of **Brutalism**—characterized by heavy borders and structural grids—with a **Tactile** paper texture, the UI feels like a collection of recovered documents and hand-painted propaganda. Every element is aligned to a strict pixel grid to maintain the integrity of the retro game aesthetic while remaining highly legible for modern players.

## Colors

The palette is rooted in the "Classic Revolutionary" spectrum, utilizing high-contrast tones to direct player attention and signify importance.

- **Deep Red (#B22222):** Used for primary actions, critical health, and nationalistic symbols. It represents the heart of the movement.
- **Golden Yellow (#FFD700):** Used for highlighting, star icons, and interactive rewards. It provides a sharp contrast against the red and brown.
- **Vintage Paper Brown (#D2B48C):** The foundational surface color. It mimics the appearance of weathered 1940s newsprint and official decrees.
- **Charcoal Black (#333333):** Used for typography and heavy "pixel" borders, ensuring readability and structural clarity.

## Typography

The typographic hierarchy distinguishes between the **Active UI** (player menus and navigation) and **Historical Narrative** (dialogue and documents).

- **UI Elements:** Use **beVietnamPro**. It is clean, modern, and provides excellent legibility in a digital game environment while supporting all Vietnamese diacritics natively.
- **Narrative & Dialogue:** Use **Courier Prime**. This monospaced, typewriter-style font is reserved for historical documents, letters, and dialogue boxes to reinforce the feeling of a 1940s intelligence report or a field commander's notes.
- **Scale:** Headlines should be bold and aggressive, reminiscent of block-printed headlines on revolutionary broadsheets.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model based on a 4px "pixel unit" to ensure all UI elements align perfectly with the game's sprite art. 

The layout follows a centered, document-focused approach on desktop and a full-bleed "field manual" approach on mobile. 
- **Margins:** Heavy outer margins (48px) create the sense of a document sitting on a desk.
- **Gutters:** Standardized 16px gutters keep information dense but organized, mirroring the layout of vintage newspapers.
- **Alignment:** Most text should be left-aligned to maintain the "typewritten" feel, while major headlines and propaganda banners are center-aligned for impact.

## Elevation & Depth

In keeping with the 2D Pixel Art aesthetic, depth is conveyed through **Bold Borders** and **Tonal Layers** rather than realistic shadows.

- **Layering:** The base layer is always the textured "Vintage Paper Brown." Overlays (menus/modals) use a slightly lighter shade of paper or a solid "Deep Red" for high-intensity messages.
- **Borders:** Every container must have a 2px or 4px solid "Charcoal Black" border. For a more decorative look, use a "double border" (a thick outer line and a thin inner line) to mimic traditional Vietnamese certificate framing.
- **Shadows:** If depth is required, use "Hard Pixel Shadows"—a solid Charcoal Black offset of 4px down and 4px right with 100% opacity. No blurs are permitted.

## Shapes

The shape language of this design system is **Sharp (0)**. 

Because the game is built on a pixel-art grid, rounded corners would feel disconnected from the environment. All buttons, frames, and progress bars must have 90-degree angles. To add character, "Stepped Corners" can be used—where the corner of a border is missing a single pixel, creating a subtle 45-degree notch that is common in retro UI design.

## Components

### Buttons
- **Primary:** Deep Red background, Charcoal Black 2px border, Golden Yellow text (Bold Caps).
- **Secondary:** Transparent background, Charcoal Black 2px border, Charcoal Black text.
- **Active State:** On hover/press, the button should shift 2px down and 2px right, mimicking a physical press, with the background color brightening slightly.

### Dialogue Boxes
- **Surface:** Vintage Paper Brown with a subtle grain texture.
- **Border:** Thick 4px Charcoal Black border with a 2px inner Golden Yellow "accent" line.
- **Text:** Courier Prime for the main text body, appearing with a "typewriter" typewriter effect.

### Timeline Progress Bar
- **Track:** A thin 4px horizontal line in Charcoal Black.
- **Fill:** Deep Red.
- **Markers:** 5-pointed Golden Yellow stars indicate major historical milestones (e.g., the August Revolution). Active milestones glow with a pixel-art "halo" effect.

### Chips & Badges
- Used for "Mission Status" or "Faction." Rectangular boxes with solid fills. For example, a "Viet Minh" badge would be Deep Red with a small Golden Yellow star icon to the left of the label.

### Input Fields
- Simple rectangular boxes with a 2px Charcoal Black border. The cursor should be a blinking solid black square.