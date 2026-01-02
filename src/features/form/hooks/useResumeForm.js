import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useResume } from '@/context/ResumeContext';
import { useEffect } from 'react';

export const resumeSchema = z.object({
  personalInfo: z.object({
    fullName: z.string().min(1, 'Full name is required'),
    email: z.string().email('Invalid email'),
    phone: z.string().min(1, 'Phone is required'),
    summary: z.string().optional(),
    photo: z.string().optional(),
    linkedin: z
      .string()
      .url('Invalid LinkedIn URL')
      .optional()
      .or(z.literal('')),
    github: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  }),
  education: z
    .array(
      z.object({
        school: z.string().min(1, 'School is required'),
        degree: z.string().min(1, 'Degree is required'),
        year: z.string().optional(),
      })
    )
    .optional(),
  experience: z
    .array(
      z.object({
        company: z.string().min(1, 'Company is required'),
        role: z.string().min(1, 'Role is required'),
        duration: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .optional(),
  skills: z.string().optional(), // Comma separated string for simplicity
});

export const useResumeForm = () => {
  const { resumeData, updateResumeData } = useResume();

  const form = useForm({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      personalInfo: resumeData.personalInfo || {},
      education: resumeData.education || [],
      experience: resumeData.experience || [],
      skills: resumeData.skills.join(', ') || '',
    },
    mode: 'onChange',
  });

  const { watch } = form;
  const values = watch();

  // Sync with context on change (debounced could be better but this is fine only local)
  useEffect(() => {
    // We update context parts only if they changed to avoid infinite loops if we were syncing back
    // But here flow is Form -> Context.
    // We treat separate sections.
    if (
      JSON.stringify(values.personalInfo) !==
      JSON.stringify(resumeData.personalInfo)
    ) {
      updateResumeData('personalInfo', values.personalInfo);
    }
    // Deep checks for arrays would be expensive, for now just sync.
    // Optimizing: Only doing it when specific fields change if needed.
    // For now, simple full sync is safer for prototype.
    updateResumeData('education', values.education);
    updateResumeData('experience', values.experience);

    // Skills array conversion
    const skillsArray = values.skills
      ? values.skills
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    updateResumeData('skills', skillsArray);
  }, [values, updateResumeData]); // Careful with deps

  return form;
};
