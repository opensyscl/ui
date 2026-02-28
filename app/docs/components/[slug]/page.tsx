import { notFound } from "next/navigation"

import { Button } from "@/components/ui/button"

// In a real app, this would come from a registry or filesystem
const components = {
  button: {
    title: "Button",
    description: "Displays a button or a component that looks like a button.",
    content: "The button component is used to trigger actions or events.",
  },
  alert: {
    title: "Alert",
    description: "Displays a callout for user attention.",
    content: "Alerts are used to communicate important messages to users.",
  },
}

export default function ComponentPage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const component = components[slug as keyof typeof components]

  if (!component) {
    notFound()
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">{component.title}</h1>
        <p className="text-xl text-muted-foreground">
          {component.description}
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>{component.content}</p>
        
        {/* Placeholder for Registry Demos */}
        <div className="mt-12 p-12 border border-dashed rounded-xl flex items-center justify-center bg-muted/20">
          <div className="text-center space-y-4">
             <p className="text-sm text-muted-foreground italic">Component Demo Placeholder</p>
             {slug === 'button' && <Button>Click me</Button>}
          </div>
        </div>
      </div>
    </div>
  )
}
