import { useNavigate } from 'react-router-dom';
import { useResume } from '@/context/ResumeContext';
import { TemplateCard } from './components/TemplateCard';
import { Button } from '@/components/ui/button';

export function TemplateSelector() {
  const { selectedTemplate, setSelectedTemplate } = useResume();
  const navigate = useNavigate();

  const handleNext = () => {
    navigate('/form');
  };

  return (
    <div className="space-y-8 animate-accordion-down">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TemplateCard
          id="modern"
          title="Modern Professional"
          description="A clean, minimalist design for tech and creative roles."
          isSelected={selectedTemplate === 'modern'}
          onSelect={setSelectedTemplate}
        />
        <TemplateCard
          id="classic"
          title="Classic Executive"
          description="Traditional layout perfect for corporate and management roles."
          isSelected={selectedTemplate === 'classic'}
          onSelect={setSelectedTemplate}
        />
        <TemplateCard
          id="creative"
          title="Creative Designer"
          description="Colorful gradient design for creative professionals."
          isSelected={selectedTemplate === 'creative'}
          onSelect={setSelectedTemplate}
        />
        <TemplateCard
          id="minimalist"
          title="Minimalist Clean"
          description="Ultra-minimal design with maximum impact."
          isSelected={selectedTemplate === 'minimalist'}
          onSelect={setSelectedTemplate}
        />
      </div>

      <div className="flex justify-end">
        <Button size="lg" onClick={handleNext} className="w-full md:w-auto">
          Start Building Resume
        </Button>
      </div>
    </div>
  );
}
