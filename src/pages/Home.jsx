import { TemplateSelector } from '@/features/selection/TemplateSelector';

export default function Home() {
  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-10 space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
          Craft Your Perfect Resume
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Select a template to get started. Our AI-enhanced builder handles the
          formatting so you can focus on the content.
        </p>
      </div>
      <TemplateSelector />
    </div>
  );
}
