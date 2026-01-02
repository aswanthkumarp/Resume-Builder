import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
// Shadcn Form is complex, let's use standard RHF Provider for simplicity or just pass form prop.
// Actually passing form prop is explicit and fine for this scale, or using FormProvider.
import { FormProvider } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { useResumeForm } from './hooks/useResumeForm';
import { PersonalDetails } from './components/PersonalDetails';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';

export const ResumeForm = () => {
  const form = useResumeForm();
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/');
  };

  const onSubmit = (data) => {
    // Data is already synced to context, just navigate
    console.log('Form Submitted', data);
    navigate('/preview');
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <Button variant="outline" size="icon" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-3xl font-bold">Fill Your Details</h1>
        </div>
        <Button onClick={form.handleSubmit(onSubmit)} size="lg">
          Preview & Download
        </Button>
      </div>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <PersonalDetails form={form} />
          <Experience form={form} />
          <Education form={form} />
          <Skills form={form} />

          <div className="flex justify-end pt-6">
            <Button type="submit" size="lg" className="w-full md:w-auto">
              Preview Resume
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
};
