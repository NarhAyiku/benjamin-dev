# Bauhaus Design System for Terminal Portfolio

## Design Philosophy

This portfolio embraces the core Bauhaus principles: **form follows function**, **geometric simplicity**, **clarity**, and **bold visual communication**. The design combines the 1980s Bauhaus revival aesthetic (inspired by designers like Malcolm Garrett, Neville Brody, and Peter Saville) with modern responsive web design, ensuring the portfolio is visually striking and fully accessible across all device sizes.

---

## Color Palette

### Primary Colors
The Bauhaus movement emphasized primary colors as fundamental design elements. Our palette reflects this philosophy while adding contemporary sophistication.

| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Bauhaus Red** | #EF4444 | 239, 68, 68 | Accent, highlights, CTAs |
| **Bauhaus Yellow** | #FBBF24 | 251, 191, 36 | Secondary accent, emphasis |
| **Bauhaus Blue** | #3B82F6 | 59, 130, 246 | Primary accent, links |

### Neutral Colors
Clean, geometric compositions require strong neutrals that provide contrast and breathing room.

| Color | Hex | RGB | Usage |
|-------|-----|-----|-------|
| **Deep Navy** | #0F172A | 15, 23, 42 | Primary background |
| **Charcoal** | #1E293B | 30, 41, 59 | Secondary background |
| **Off-White** | #F8FAFC | 248, 250, 252 | Text, light backgrounds |
| **Gray** | #64748B | 100, 116, 139 | Secondary text, borders |

### Color Application Rules

The portfolio uses a **high-contrast approach** inspired by 1980s Bauhaus revival. Primary colors appear as bold geometric blocks, overlays, and accents against neutral backgrounds. This creates visual hierarchy and guides user attention through the interface. Color blocks should never be purely decorative—each color serves a functional purpose in organizing content or highlighting important information.

---

## Typography

### Typeface Selection

**Primary Typeface: Futura (or Gotham as fallback)**
Futura embodies Bauhaus principles perfectly. Its geometric forms, clean lines, and mathematical precision make it the ideal choice for headlines and primary navigation. The typeface was designed in 1927 by Paul Renner and has been a staple of modernist design ever since.

**Secondary Typeface: Inter (modern alternative to Helvetica)**
For body text and secondary content, Inter provides excellent legibility while maintaining the clean, geometric aesthetic. It's a contemporary sans-serif that honors Bauhaus principles without feeling dated.

**Monospace Typeface: IBM Plex Mono**
For code snippets, technical content, and maintaining the terminal aesthetic, IBM Plex Mono provides a clean, geometric monospace font that complements the overall design system.

### Typography Scale

The responsive typography scale ensures readability across all device sizes while maintaining visual hierarchy.

| Element | Mobile (320px) | Tablet (768px) | Desktop (1024px) | Large (1920px) |
|---------|----------------|----------------|------------------|-----------------|
| **H1** | 28px / 1.2 | 36px / 1.2 | 48px / 1.2 | 64px / 1.2 |
| **H2** | 24px / 1.3 | 28px / 1.3 | 36px / 1.3 | 48px / 1.3 |
| **H3** | 20px / 1.4 | 24px / 1.4 | 28px / 1.4 | 36px / 1.4 |
| **Body** | 16px / 1.6 | 16px / 1.6 | 18px / 1.6 | 20px / 1.6 |
| **Small** | 14px / 1.5 | 14px / 1.5 | 16px / 1.5 | 18px / 1.5 |

### Font Weight Usage

- **Bold (700)**: Headlines, section titles, emphasis
- **Regular (400)**: Body text, descriptions
- **Light (300)**: Secondary information, captions

---

## Layout System

### Grid Foundation

The Bauhaus design system uses a **flexible 12-column grid** that adapts to different screen sizes. This grid provides structure while allowing for asymmetrical, dynamic compositions—a hallmark of 1980s Bauhaus revival design.

### Responsive Breakpoints

| Device | Breakpoint | Columns | Gutter | Max Width |
|--------|-----------|---------|--------|-----------|
| **Mobile** | 320px | 4 | 16px | 100% |
| **Tablet** | 768px | 8 | 20px | 750px |
| **Desktop** | 1024px | 12 | 24px | 1000px |
| **Large** | 1920px | 12 | 32px | 1400px |

### Spacing Scale

Consistent spacing creates visual harmony and maintains the geometric precision of Bauhaus design.

| Scale | Value | Usage |
|-------|-------|-------|
| **xs** | 4px | Micro spacing |
| **sm** | 8px | Small gaps |
| **md** | 16px | Standard spacing |
| **lg** | 24px | Section spacing |
| **xl** | 32px | Large sections |
| **2xl** | 48px | Major sections |
| **3xl** | 64px | Full-width spacing |

---

## Geometric Elements

### Shapes & Forms

The Bauhaus movement emphasized geometric shapes as fundamental design elements. The portfolio incorporates these shapes strategically to create visual interest and guide composition.

**Rectangles**: Primary containers, content blocks, color overlays
**Circles**: Accent elements, profile images, decorative elements
**Triangles**: Directional indicators, dynamic accents
**Lines**: Dividers, borders, structural elements

### Shape Usage Rules

Geometric shapes should never be purely decorative. Each shape serves a functional purpose: organizing content, creating visual hierarchy, or guiding user attention. Shapes are typically rendered in primary colors (red, yellow, blue) against neutral backgrounds to maximize contrast and visual impact.

---

## Visual Hierarchy

### Contrast & Emphasis

The portfolio uses **high contrast** as the primary tool for establishing visual hierarchy. This approach is inspired by 1980s Bauhaus revival designers who used bold color blocks and geometric shapes to guide viewer attention.

**Primary Emphasis**: Bold color blocks (red, yellow, or blue) with large typography
**Secondary Emphasis**: Neutral backgrounds with gray text
**Tertiary Emphasis**: Subtle borders and light gray backgrounds

### Visual Weight

Elements are weighted through size, color intensity, and positioning. Large geometric shapes in primary colors carry the most visual weight, while subtle gray text provides supporting information.

---

## Component Design Principles

### Buttons

Buttons use primary colors (red, yellow, blue) with bold, geometric shapes. Text is rendered in uppercase or mixed case using Futura for maximum impact. Buttons maintain consistent padding and sizing across all breakpoints.

### Cards

Content cards use neutral backgrounds (deep navy or charcoal) with subtle borders or color accents. Cards are organized on a flexible grid that adapts to different screen sizes. Each card maintains consistent spacing and typography hierarchy.

### Navigation

Navigation is asymmetrical and dynamic, reflecting 1980s Bauhaus revival aesthetics. Primary navigation uses bold typography and color accents. Secondary navigation is subtle and hierarchical.

### Images & Media

Images are treated as design elements, not just content. They're often combined with geometric overlays, color blocks, or typography in a style inspired by Bauhaus photomontage techniques. This approach creates visual interest while maintaining design coherence.

---

## Responsive Design Strategy

### Mobile-First Approach

The portfolio is designed mobile-first, ensuring excellent usability on small screens. All elements scale proportionally as screen size increases, maintaining visual hierarchy and readability.

### Breakpoint Strategy

- **Mobile (320px-767px)**: Single column, stacked layouts, larger touch targets
- **Tablet (768px-1023px)**: Two-column layouts, optimized spacing
- **Desktop (1024px-1919px)**: Multi-column layouts, full visual system
- **Large/Projection (1920px+)**: Maximum width constraints, generous spacing

### Flexible Typography & Spacing

Typography and spacing scale fluidly across breakpoints using CSS custom properties and responsive units. This ensures the design maintains visual harmony at any screen size.

### Touch-Friendly Design

On mobile devices, interactive elements (buttons, links, navigation) are sized for comfortable touch interaction (minimum 44x44px). Spacing is increased to prevent accidental interactions.

---

## Animation & Interaction

### Micro-interactions

Subtle animations provide feedback and enhance user experience without overwhelming the geometric aesthetic. Animations use smooth easing and consistent timing across the portfolio.

### Hover States

Desktop hover states provide visual feedback through color changes, scale transforms, or underlines. These interactions maintain the bold, geometric aesthetic.

### Transitions

All transitions use consistent timing (200-300ms) and easing functions (ease-in-out) to create a cohesive interaction experience.

---

## Accessibility

### Color Contrast

All text maintains WCAG AA contrast ratios (4.5:1 for body text, 3:1 for large text). The high-contrast Bauhaus aesthetic naturally supports accessibility requirements.

### Typography Accessibility

- Minimum font size: 16px for body text
- Line height: 1.6 for body text, 1.2 for headlines
- Adequate letter spacing for readability
- Responsive sizing ensures readability at all breakpoints

### Interactive Elements

All interactive elements are keyboard accessible and include focus states. Touch targets maintain minimum 44x44px size on mobile devices.

---

## Implementation Guidelines

### CSS Custom Properties

The design system uses CSS custom properties for colors, typography, spacing, and other design tokens. This approach ensures consistency across the portfolio and simplifies maintenance.

### Tailwind Configuration

Tailwind CSS is configured to support the Bauhaus design system through custom color palettes, typography scales, and spacing systems. Custom utilities extend Tailwind's functionality for geometric shapes and layout patterns.

### Component Library

Reusable components (buttons, cards, navigation, etc.) are built following the design system principles. Components are responsive by default and support all breakpoints.

---

## Design Inspiration

This design system draws inspiration from:

- **Herbert Bayer**: Pioneering publication design and typography
- **László Moholy-Nagy**: Photomontage and experimental composition
- **Malcolm Garrett & Kasper de Graaf**: 1980s Bauhaus revival
- **Neville Brody**: Contemporary Bauhaus typography
- **Peter Saville**: Industrial design and visual identity

The portfolio honors these designers' legacies while creating a contemporary, responsive web experience that celebrates Bauhaus principles.

---

**Design System Version:** 1.0
**Last Updated:** March 27, 2026
**Status:** Ready for Implementation
