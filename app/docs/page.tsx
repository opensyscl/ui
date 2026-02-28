export default function DocsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Introduction</h1>
        <p className="text-xl text-muted-foreground">
          Welcome to AnnUI, a modern React component library built with Tailwind CSS and Radix UI.
        </p>
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          AnnUI is designed to be highly customizable, accessible, and developer-friendly. 
          Instead of installing as a dependency, you copy and paste the components you need 
          directly into your project.
        </p>
        <h2 className="text-2xl font-semibold mt-8 mb-4">Features</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Accessible:</strong> Components are built on top of Radix UI for best-in-class accessibility.</li>
          <li><strong>Customizable:</strong> Use Tailwind CSS to style your components however you want.</li>
          <li><strong>Modern:</strong> Built for Next.js 15, React 19, and Tailwind CSS v4.</li>
          <li><strong>Lightweight:</strong> Only include the code you actually use.</li>
        </ul>
      </div>
    </div>
  )
}
