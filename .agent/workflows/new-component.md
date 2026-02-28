---
description: Cómo crear un nuevo componente en el registry de AnnUI (clarity-react)
---

# Crear un nuevo componente

> Reemplaza `<nombre>` con el nombre del componente en kebab-case (ej: `alert`, `badge`, `toast`).

## 1. Crear el componente en ambos estilos

// turbo-all

```bash
# Crear el archivo del componente en default
touch registry/default/annui/<nombre>.tsx
```

```bash
# Copiar al estilo gourmet (mismo contenido inicialmente)
cp registry/default/annui/<nombre>.tsx registry/gourmet/annui/<nombre>.tsx
```

El componente debe seguir esta estructura base:

```tsx
import * as React from "react"
import { cn } from "@/lib/utils"

const MiComponente = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("...", className)}
    {...props}
  />
))
MiComponente.displayName = "MiComponente"

export { MiComponente }
```

## 2. Registrar en `registry/registry-ui.ts`

Agregar una entrada al array `ui`:

```typescript
{
  name: "<nombre>",
  type: "registry:ui",
  dependencies: ["lucide-react"], // dependencias npm necesarias
  // registryDependencies: ["button"], // si depende de otro componente del registry
  files: [
    {
      path: "annui/<nombre>.tsx",
      type: "registry:ui",
    },
  ],
},
```

## 3. Crear el ejemplo (demo) en ambos estilos

Crear `registry/default/example/<nombre>-demo.tsx` con un ejemplo de uso:

```tsx
import { MiComponente } from "@/registry/default/annui/<nombre>"

export default function MiComponenteDemo() {
  return <MiComponente>Contenido de ejemplo</MiComponente>
}
```

```bash
# Copiar al estilo gourmet
cp registry/default/example/<nombre>-demo.tsx registry/gourmet/example/<nombre>-demo.tsx
```

## 4. Registrar el ejemplo en `registry/registry-examples.ts`

Agregar una entrada al array `examples`:

```typescript
{
  name: "<nombre>-demo",
  type: "registry:example",
  registryDependencies: ["<nombre>"],
  files: [
    {
      path: "example/<nombre>-demo.tsx",
      type: "registry:example",
    },
  ],
},
```

## 5. Construir el registro

// turbo

```bash
npm run build:registry
```

Debe terminar con `✅ Done!`.

## 6. Crear la página de documentación

Crear `content/docs/components/<nombre>.mdx`:

```mdx
---
title: MiComponente
description: Breve descripción del componente.
---

<ComponentPreview
  name="<nombre>-demo"
  description="Breve descripción del componente."
/>

## Installation

<ComponentInstall>

<CLIInstall>

\```bash
npx shadcn@latest add https://annui.org/r/<nombre>
\```

</CLIInstall>

<ManualInstall>

<Steps>

<Step>

Copy and paste the following code into your project

</Step>

<ComponentSource name="<nombre>" />

<Step>

Update the import paths to match your project setup

</Step>

</Steps>

</ManualInstall>

</ComponentInstall>

## Usage

\```tsx
import { MiComponente } from "@/components/ui/<nombre>"
\```

\```tsx
<MiComponente>Contenido</MiComponente>
\```
```

## 7. Verificar

Ejecutar el dev server y navegar a la página del componente:

```bash
npm run dev
```

Abrir `http://localhost:3000/docs/components/<nombre>` en el navegador.

## Checklist rápida

- [ ] `registry/default/annui/<nombre>.tsx`
- [ ] `registry/gourmet/annui/<nombre>.tsx`
- [ ] Entrada en `registry/registry-ui.ts`
- [ ] `registry/default/example/<nombre>-demo.tsx`
- [ ] `registry/gourmet/example/<nombre>-demo.tsx`
- [ ] Entrada en `registry/registry-examples.ts`
- [ ] `npm run build:registry` → ✅ Done!
- [ ] `content/docs/components/<nombre>.mdx`
