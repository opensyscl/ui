---
description: How to add a new particle component to the COSS UI library
---

# Adding a New Particle Component

Follow these steps to add a new particle to the COSS UI design system.

## Prerequisites

- [ ] Identify the component category (e.g., button, input, dialog)
- [ ] Check the highest existing number in that category
- [ ] Plan which UI primitives you'll use

## Steps

### 1. Create the Particle File

Create a new file in `apps/ui/registry/default/particles/`:

```bash
touch apps/ui/registry/default/particles/p-{component}-{N}.tsx
```

**Template:**
```tsx
import { Button } from "@/registry/default/ui/button";

export default function Particle() {
  return (
    // Your component JSX here
  );
}
```

⚠️ **IMPORTANT:** Always name the export `Particle`

### 2. Add to Registry

Edit `apps/ui/registry/registry-particles.ts` and add your entry:

```tsx
{
  categories: categories("button"),
  description: "Your description here (≤15 words)",
  files: [{ path: "particles/p-button-N.tsx", type: "registry:block" }],
  name: "p-button-N",
  registryDependencies: ["@coss/button"],
  type: "registry:block",
}
```

### 3. Format Code

// turbo
```bash
cd /home/jos/root/josbert.dev/coss/apps/ui && bun run format:all
```

### 4. Build Registry

// turbo
```bash
cd /home/jos/root/josbert.dev/coss/apps/ui && bun run registry:build
```

### 5. Propagate UI Changes

// turbo
```bash
cd /home/jos/root/josbert.dev/coss/apps/ui && bun run ui:propagate
```

### 6. Optional: Add to Documentation

Add to relevant MDX file in `content/docs/components/`:

```mdx
<ComponentPreview name="p-button-N" />
```

### 7. Test Locally

```bash
cd /home/jos/root/josbert.dev/coss && bun run dev --filter=ui
```

Visit http://localhost:4000/ui to verify your particle appears correctly.

## Naming Reference

| Component Type | Example Name |
|---------------|--------------|
| Simple | `p-button-1.tsx` |
| Multi-word | `p-alert-dialog-1.tsx` |
| Input group | `p-input-group-3.tsx` |
| Number field | `p-number-field-2.tsx` |

## Category Reference (use spaces, not hyphens)

```
"button", "input", "select", "checkbox", "radio group",
"alert dialog", "input group", "number field", "toggle group"
```
