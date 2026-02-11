---
description: How to create or modify the UI Design System tokens and theme
---

# UI Design System Workflow

This workflow guides you through creating or modifying design tokens in the COSS UI design system.

## Overview

The design system lives in:
- **Tokens**: `packages/ui/src/styles/globals.css`
- **Components**: `packages/ui/src/ui/`
- **Utilities**: `packages/ui/src/lib/utils.ts`

---

## Adding New Color Tokens

### 1. Edit globals.css

Open `packages/ui/src/styles/globals.css` and add your tokens:

```css
/* Add to @theme inline section */
@theme inline {
  --color-your-token: var(--your-token);
  --color-your-token-foreground: var(--your-token-foreground);
}

/* Add to :root for light mode */
:root {
  --your-token: #hexvalue;
  --your-token-foreground: #hexvalue;
}

/* Add to .dark for dark mode */
.dark {
  --your-token: #hexvalue-dark;
  --your-token-foreground: #hexvalue-dark;
}
```

### 2. Use in Components

```tsx
// As Tailwind class
className="bg-your-token text-your-token-foreground"

// As CSS variable
style={{ backgroundColor: 'var(--your-token)' }}
```

---

## Standard Token Types

### Semantic Colors (Required)

| Token | Purpose | Example |
|-------|---------|---------|
| `--background` | Page background | white / zinc-950 |
| `--foreground` | Primary text | zinc-900 / zinc-100 |
| `--primary` | Primary actions | brand color |
| `--primary-foreground` | Text on primary | contrast color |
| `--secondary` | Secondary elements | muted variant |
| `--muted` | Disabled/subtle | very light |
| `--muted-foreground` | Secondary text | gray |
| `--accent` | Highlights | subtle color |
| `--destructive` | Errors/delete | red |
| `--border` | Borders | transparent gray |
| `--input` | Input borders | same as border |
| `--ring` | Focus rings | accent color |

### Status Colors (Recommended)

| Token | Purpose |
|-------|---------|
| `--success` | Success states (green) |
| `--warning` | Warning states (yellow/amber) |
| `--info` | Info states (blue) |
| `--destructive` | Error states (red) |

### Component-Specific

| Token | Purpose |
|-------|---------|
| `--card` | Card backgrounds |
| `--popover` | Popover/dropdown backgrounds |
| `--sidebar-*` | Sidebar-specific colors |
| `--chart-*` | Chart/graph colors |

---

## Adding a New Breakpoint

### 1. Add to globals.css

```css
@theme inline {
  --breakpoint-3xl: 1600px;
  --breakpoint-4xl: 2000px;
}
```

### 2. Use in Components

```tsx
className="hidden 3xl:block 4xl:text-xl"
```

---

## Adding Custom Utilities

### 1. Add to globals.css

```css
@utility your-utility {
  /* Your CSS here */
  @apply some-tailwind-classes;
}
```

### 2. Use in Components

```tsx
className="your-utility"
```

---

## Modifying Component Sizes

### Standard Size Scale

| Size | Min Height | Padding X | Icon Size |
|------|------------|-----------|-----------|
| `xs` | 24px (h-6) | 8px (px-2) | 12px |
| `sm` | 28px (h-7) | 10px (px-2.5) | 14px |
| `default` | 32px (h-8) | 12px (px-3) | 16px |
| `lg` | 36px (h-9) | 14px (px-3.5) | 16px |
| `xl` | 40px (h-10) | 16px (px-4) | 18px |

### Update Component Variants

Edit the component in `packages/ui/src/ui/`:

```tsx
const componentVariants = cva("base-classes", {
  variants: {
    size: {
      xs: "min-h-6 px-2 text-xs [&_svg]:size-3",
      sm: "min-h-7 px-2.5 text-sm [&_svg]:size-3.5",
      default: "min-h-8 px-3 [&_svg]:size-4",
      lg: "min-h-9 px-3.5 [&_svg]:size-4",
      xl: "min-h-10 px-4 text-base [&_svg]:size-4.5",
    },
  },
});
```

---

## Build and Propagate Changes

After modifying the design system:

// turbo
### 1. Format Code

```bash
cd /home/jos/root/josbert.dev/coss && bun run format
```

// turbo
### 2. Propagate UI Changes

```bash
cd /home/jos/root/josbert.dev/coss/apps/ui && bun run ui:propagate
```

### 3. Test Locally

```bash
cd /home/jos/root/josbert.dev/coss && bun run dev --filter=ui
```

---

## Dark Mode Guidelines

1. **Always provide both modes**: Every color token needs `:root` and `.dark` values
2. **Use semantic tokens**: Prefer `bg-background` over `bg-white dark:bg-zinc-950`
3. **Test contrast**: Ensure sufficient contrast in both modes
4. **Use alpha values**: `--alpha(var(--color-white) / 6%)` for subtle overlays

---

## Design Token Checklist

When creating a complete design system:

- [ ] Background & foreground colors
- [ ] Primary & secondary colors
- [ ] Muted & accent colors
- [ ] Status colors (success, warning, info, destructive)
- [ ] Border & ring colors
- [ ] Card & popover variants
- [ ] Chart colors (if using charts)
- [ ] Sidebar colors (if using sidebar)
- [ ] Border radius scale
- [ ] Font families (sans, heading, mono)
- [ ] Custom breakpoints (if needed)
- [ ] Custom utilities (if needed)
- [ ] Dark mode variants for ALL tokens

---

## Example: Adding a Brand Color

### globals.css

```css
@theme inline {
  --color-brand: var(--brand);
  --color-brand-foreground: var(--brand-foreground);
  --color-brand-muted: var(--brand-muted);
}

:root {
  --brand: #6366f1;
  --brand-foreground: #ffffff;
  --brand-muted: #e0e7ff;
}

.dark {
  --brand: #818cf8;
  --brand-foreground: #1e1b4b;
  --brand-muted: #312e81;
}
```

### Usage in Component

```tsx
<button className="bg-brand text-brand-foreground hover:bg-brand/90">
  Brand Button
</button>

<div className="bg-brand-muted p-4 rounded-lg">
  Muted brand container
</div>
```
