# Zostel Brand Style Guide

A comprehensive guide for maintaining brand consistency across all Zostel touchpoints.

---

## 1. Logo System

### 1.1 Logo Symbol

The Zostel symbol represents travel, exploration, and community. It features an interlocking star pattern that symbolizes:
- **Multiple directions** - The spirit of exploration and adventure
- **Convergence at center** - Community and unity among travelers
- **Radiating energy** - Dynamism and the excitement of travel

**Construction:**
- Based on a precise bezier path with mathematical proportions
- ViewBox: `270 3 150 157` (original scale)
- Can be scaled to any size while maintaining proportions

**Minimum Sizes:**
- Digital: 24px (symbol only), 48px (with wordmark)
- Print: 10mm (symbol only), 20mm (with wordmark)

### 1.2 Wordmark

The ZOSTEL wordmark uses expanded letter spacing for a distinctive, premium feel.

**Typography:** Custom letter spacing (tracking: 0.3em for display, 0.2em for smaller sizes)

**Rules:**
- Never recreate or modify the wordmark
- Always use the official SVG/font files
- Maintain aspect ratio when scaling

### 1.3 Clear Space

Maintain minimum clear space equal to the height of the symbol (1x) on all sides.

```
    ┌─────────────┐
    │    1x       │
    │  ┌─────┐    │
    │ 1x│LOGO│1x  │
    │  └─────┘    │
    │    1x       │
    └─────────────┘
```

### 1.4 Color Applications

| Variant | Background | Symbol | Wordmark |
|---------|------------|--------|----------|
| Primary (2-color) | White | Orange (#f15824) | Grey (#2b2b2a) |
| Reverse (1-color) | Orange or Dark | White | White |
| Monochrome | Any | Grey or White | Same as symbol |

---

## 2. Color System

### 2.1 Primary Palette

| Name | Hex | Pantone | RGB | Usage |
|------|-----|---------|-----|-------|
| Warm Orange | #f15824 | 7417 C | 241, 88, 36 | Primary brand, CTAs, accents |
| Steel Grey | #2b2b2a | 7540 C | 43, 43, 42 | Text, headers, professional |
| White | #FFFFFF | - | 255, 255, 255 | Backgrounds, text on dark |
| Beige | #F0EDDE | - | 240, 237, 222 | Soft backgrounds |

### 2.2 Secondary Palettes

#### Sunny Days
- Sunny Yellow: #FFAA00
- Deep Orange: #FF5500
- Lemon: #FFF000

#### Waters
- Sky Blue: #99DDFF
- Aqua: #33CCCC
- Deep Cyan: #0066CC

#### Fields
- Lime: #CCFF00
- Teal: #00AA77
- Green: #99DD00

#### Flowers
- Magenta: #FF0066
- Peach: #FFCC77
- Pink: #FF1199

#### Valleys
- Purple: #9955CC
- Lavender: #6688CC
- Mauve: #FF99CC

### 2.3 Tint System

Each color supports 5 tint levels:
- **100%** - Full saturation (base color)
- **80%** - Slightly lighter
- **60%** - Medium tint
- **40%** - Light tint
- **20%** - Near white

**Formula:** Mix base color with white at specified percentage.

### 2.4 Gradient Recipes

| Name | CSS | Usage |
|------|-----|-------|
| Sunset | `linear-gradient(135deg, #FFAA00, #f15824, #FF0066)` | Hero sections, warm themes |
| Ocean | `linear-gradient(135deg, #99DDFF, #33CCCC, #0066CC)` | Water themes, calm moods |
| Forest | `linear-gradient(135deg, #CCFF00, #00AA77, #99DD00)` | Nature, eco themes |
| Brand | `linear-gradient(135deg, #f15824, #FF0066)` | Primary brand gradient |

---

## 3. Typography System

### 3.1 Font Family

**Primary:** Futura
- Futura Bold - Headlines, display text
- Futura Medium - Subheadings, emphasis
- Futura Book - Body text

**Fallback Stack:**
```css
font-family: 'Futura', 'Trebuchet MS', Arial, sans-serif;
```

### 3.2 Type Scale

| Level | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| Display | 48-72px | Bold | 1.1 | Hero headlines |
| H1 | 36-48px | Bold | 1.2 | Page titles |
| H2 | 28-36px | Bold | 1.25 | Section headers |
| H3 | 20-24px | Medium | 1.3 | Subsection headers |
| Body | 16-18px | Book | 1.6 | Paragraphs |
| Caption | 12-14px | Book | 1.4 | Labels, metadata |

### 3.3 Letter Spacing

| Context | Tracking |
|---------|----------|
| Display text | 0.02-0.05em |
| Body text | 0 (normal) |
| Wordmark (spaced) | 0.2-0.3em |
| All caps text | 0.1em |

---

## 4. Icon System

### 4.1 Grid System

**Standard Grid:** 24x24px
**Large Grid:** 48x48px

Icons should align to a 2px grid within the viewbox.

### 4.2 Stroke Specifications

| Property | Value |
|----------|-------|
| Stroke width | 2px (24x24), 3px (48x48) |
| Stroke linecap | Round |
| Stroke linejoin | Round |
| Corner radius | 2px minimum |

### 4.3 Style Guidelines

- **Minimal** - Use the fewest paths possible
- **Geometric** - Based on circles, squares, triangles
- **Consistent** - Same visual weight across all icons
- **Recognizable** - Clear at small sizes

### 4.4 Color Usage

| Context | Color |
|---------|-------|
| Default | #2b2b2a (Steel Grey) |
| Active/Hover | #f15824 (Warm Orange) |
| On dark background | #FFFFFF (White) |
| Disabled | #999999 (50% grey) |

### 4.5 Naming Convention

```
{category}-{name}.svg
```

Examples:
- `ui-chevron-left.svg`
- `amenities-wifi.svg`
- `nature-mountain.svg`
- `cities-tokyo.svg`

---

## 5. Illustration System

### 5.1 Style Principles

1. **Minimal** - Reduce to essential shapes
2. **Geometric** - Mathematical precision
3. **Flat** - No gradients or 3D effects (unless intentional)
4. **Brand-aligned** - Use only brand color palette

### 5.2 Indian Art Influences

Incorporate elements from traditional Indian art:

**Gond Art:**
- Intricate patterns within shapes
- Dot work and line patterns
- Nature-inspired motifs

**Khovar Art:**
- Bold geometric patterns
- Symmetrical designs
- Tribal aesthetics

### 5.3 Composition Guidelines

- Use rule of thirds for placement
- Maintain visual hierarchy
- Include clear focal points
- Balance positive and negative space

### 5.4 Categories

| Category | Content | Style Notes |
|----------|---------|-------------|
| Landmarks | Famous buildings, monuments | Simplified silhouettes |
| Nature | Mountains, trees, water | Organic shapes |
| People | Travelers, activities | Geometric/minimal |
| Patterns | Decorative backgrounds | Repetitive motifs |
| Scenes | Complete compositions | Multi-layer depth |

---

## 6. Animation System

### 6.1 Timing Functions

| Name | CSS | Usage |
|------|-----|-------|
| Ease Out | `cubic-bezier(0.2, 0, 0.4, 1)` | Entrances |
| Ease In Out | `cubic-bezier(0.4, 0, 0.6, 1)` | Morphs, loops |
| Bounce | `cubic-bezier(0.2, 1.5, 0.4, 1)` | Playful elements |
| Linear | `linear` | Continuous rotation |

### 6.2 Duration Guidelines

| Type | Duration | Notes |
|------|----------|-------|
| Micro-interaction | 100-200ms | Hover states, toggles |
| Short transition | 200-400ms | Fades, slides |
| Medium animation | 400-800ms | Entrances, reveals |
| Long animation | 1-2s | Complex sequences |
| Loop | 2-8s | Background animations |

### 6.3 Lottie Specifications

- **Frame rate:** 60fps (smooth), 30fps (file size)
- **Canvas size:** 100x100 (normalized)
- **Export format:** JSON
- **Optimization:** Remove unused properties

### 6.4 Animation Types

| Type | Description | Use Case |
|------|-------------|----------|
| Assembly | Elements combine to form whole | Logo reveal |
| Pulse | Gentle scale/opacity cycle | Attention, loading |
| Draw | Stroke path reveal | Logo, icons |
| Rotate | Continuous spin | Loading, decoration |
| Bounce | Spring-like entrance | Interactive elements |
| Wave | Flowing motion | Water, decorative |

---

## 7. Photography Guidelines

### 7.1 Style Requirements

- **Authentic** - Real moments, not staged
- **Warm** - Golden hour preferred
- **Human** - People as focal point
- **Adventurous** - Action and exploration

### 7.2 Subject Categories

1. **Travelers** - Solo, groups, diverse ages
2. **Accommodations** - Dorms, common areas, unique features
3. **Activities** - Trekking, socializing, local experiences
4. **Destinations** - Landscapes, cities, landmarks

### 7.3 Color Treatment

- Warm color grading
- Slightly increased saturation
- Natural skin tones
- Consistent across series

### 7.4 Composition

- Rule of thirds
- Leading lines
- Depth and layers
- Negative space for text overlay

---

## 8. Usage Do's and Don'ts

### Do's

- Use official asset files
- Maintain clear space
- Follow color guidelines
- Use appropriate sizes
- Check contrast ratios

### Don'ts

- Stretch or distort logos
- Use unapproved colors
- Add effects (shadows, glows)
- Recreate the wordmark
- Place on busy backgrounds
- Use below minimum sizes

---

## 9. Digital Specifications

### 9.1 Web

- **Primary font:** System font stack with Futura
- **Icon format:** SVG
- **Image format:** WebP with JPG fallback
- **Animation format:** Lottie JSON or CSS

### 9.2 Social Media

| Platform | Logo Size | Image Ratio |
|----------|-----------|-------------|
| Instagram | 110px | 1:1, 4:5 |
| Facebook | 180px | 1.91:1 |
| Twitter | 400px | 16:9 |
| LinkedIn | 300px | 1.91:1 |

### 9.3 Email

- Logo width: 150-200px
- Use PNG with transparency
- Inline CSS only
- System fonts for body

---

## 10. Print Specifications

### 10.1 Logo

- **Format:** Vector (AI, EPS, PDF)
- **Color mode:** CMYK
- **Minimum size:** 20mm width

### 10.2 Colors

| Name | CMYK |
|------|------|
| Warm Orange | C:0 M:75 Y:95 K:0 |
| Steel Grey | C:0 M:0 Y:0 K:90 |

### 10.3 Paper

- Uncoated stock preferred
- Minimum 120gsm for quality
- Consider texture for premium

---

*Last updated: January 2026*
*Version: 2.0*
