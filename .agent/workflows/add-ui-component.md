---
description: How to add a new core UI component to @coss/ui package
---

# Adding a New Core UI Component

This workflow creates a new core component in `packages/ui/src/ui/`.

## Prerequisites

- [ ] Component doesn't exist yet in `packages/ui/src/ui/`
- [ ] Identify Base UI primitives to use (if any)
- [ ] Plan variants and sizes

## Steps

### 1. Create Component File

Create `packages/ui/src/ui/{component-name}.tsx`:

**Template:**
```tsx
import { mergeProps } from "@base-ui-components/react/merge-props";
import { useRender } from "@base-ui-components/react/use-render";
import { cn } from "@coss/ui/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

const componentVariants = cva(
  // Base classes
  "inline-flex items-center justify-center rounded-lg transition-colors",
  {
    defaultVariants: {
      variant: "default",
      size: "default",
    },
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border border-border bg-transparent",
        ghost: "bg-transparent hover:bg-accent",
      },
      size: {
        default: "h-9 px-4",
        sm: "h-8 px-3 text-sm",
        lg: "h-10 px-6",
      },
    },
  }
);

interface ComponentProps extends useRender.ComponentProps<"div"> {
  variant?: VariantProps<typeof componentVariants>["variant"];
  size?: VariantProps<typeof componentVariants>["size"];
}

function Component({ className, variant, size, render, ...props }: ComponentProps) {
  const defaultProps = {
    className: cn(componentVariants({ className, size, variant })),
    "data-slot": "component-name",
  };

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(defaultProps, props),
    render,
  });
}

export { Component, componentVariants };
```

### 2. Add to Registry UI

Edit `apps/ui/registry/registry-ui.ts`:

```tsx
{
  dependencies: [],
  files: [{ path: "ui/component-name.tsx", type: "registry:ui" }],
  name: "@coss/component-name",
  registryDependencies: [],
  type: "registry:ui",
}
```

### 3. Copy to Apps UI Registry

Copy the component to `apps/ui/registry/default/ui/`:

```bash
cp packages/ui/src/ui/component-name.tsx apps/ui/registry/default/ui/
```

### 4. Add Category (if new)

If this is a new category, add to `apps/ui/registry/registry-categories.ts`:

```tsx
export const componentCategories = [
  // ... existing categories
  "component name", // Use spaces, not hyphens
] as const;
```

### 5. Format and Build

// turbo
```bash
cd /home/jos/root/josbert.dev/coss/apps/ui && bun run format:all
```

// turbo
```bash
cd /home/jos/root/josbert.dev/coss/apps/ui && bun run registry:build
```

### 6. Create Documentation

Create `apps/ui/content/docs/components/component-name.mdx`:

```mdx
---
title: Component Name
description: A brief description of what this component does.
---

## Installation

<CodeTabs>
```bash tab="bun"
bunx shadcn@latest add @coss/component-name
```
```bash tab="npm"
npx shadcn@latest add @coss/component-name
```
</CodeTabs>

## Usage

```tsx
import { Component } from "@coss/ui/ui/component-name";

export default function Example() {
  return <Component>Hello</Component>;
}
```

## Examples

### Default

<ComponentPreview name="p-component-1" />

### Variants

<ComponentPreview name="p-component-2" />
```

### 7. Create Initial Particles

Create at least one particle demonstrating the component:

```bash
touch apps/ui/registry/default/particles/p-component-1.tsx
```

### 8. Test

```bash
cd /home/jos/root/josbert.dev/coss && bun run dev --filter=ui
```

## Checklist

- [ ] Component file created in `packages/ui/src/ui/`
- [ ] Uses CVA for variants
- [ ] Has `data-slot` attribute
- [ ] Added to `registry-ui.ts`
- [ ] Copied to `apps/ui/registry/default/ui/`
- [ ] Category added (if new)
- [ ] Documentation MDX created
- [ ] At least one particle created
- [ ] Registry built
- [ ] Tested locally
