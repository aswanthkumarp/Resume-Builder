import { useRef } from 'react';
import { useResume } from '@/context/ResumeContext';
import { Button } from '@/components/ui/button';
import { ModernTemplate } from './components/ModernTemplate';
import { ClassicTemplate } from './components/ClassicTemplate';
import { CreativeTemplate } from './components/CreativeTemplate';
import { MinimalistTemplate } from './components/MinimalistTemplate';
import { Printer, Share2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ResumePreview = () => {
  const { resumeData, selectedTemplate, setSelectedTemplate } = useResume();
  const navigate = useNavigate();
  const componentRef = useRef();

  const handlePrint = () => {
    window.print();
  };

  const templateMap = {
    modern: ModernTemplate,
    classic: ClassicTemplate,
    creative: CreativeTemplate,
    minimalist: MinimalistTemplate,
  };

  const TemplateComponent = templateMap[selectedTemplate] || ModernTemplate;

  return (
    <div className="container mx-auto py-8 px-4 print:p-0 print:max-w-none">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 print:hidden bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Button variant="ghost" onClick={() => navigate('/form')}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Edit Details
          </Button>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500 hidden md:inline">
              Template:
            </span>
            <select
              className="px-3 py-2 rounded-md border text-sm bg-background"
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
            >
              <option value="modern">Modern Professional</option>
              <option value="classic">Classic Executive</option>
              <option value="creative">Creative Designer</option>
              <option value="minimalist">Minimalist Clean</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <Button
            variant="outline"
            onClick={() => alert('Feature coming soon!')}
          >
            <Share2 className="mr-2 h-4 w-4" /> Share
          </Button>
          <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" /> Download PDF
          </Button>
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden lg:p-10 bg-slate-100 dark:bg-slate-900 print:border-none print:p-0 print:bg-white flex justify-center">
        <div className="bg-white print:w-full max-w-[210mm] w-full shadow-2xl print:shadow-none transition-transform origin-top scale-[0.8] md:scale-100">
          <TemplateComponent data={resumeData} />
        </div>
      </div>
    </div>
  );
};
