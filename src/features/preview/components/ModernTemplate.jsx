import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export const ModernTemplate = ({ data }) => {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    skills = [],
  } = data;

  return (
    <div className="bg-white text-slate-800 h-full min-h-[1100px] w-full p-8 shadow-lg print:shadow-none print:p-0">
      <header className="border-b-4 border-blue-600 pb-6 mb-6 flex justify-between items-start gap-6">
        <div className="flex-1">
          <h1 className="text-4xl font-bold uppercase tracking-wider text-slate-900">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-xl mt-2 text-slate-600 font-light">
            {personalInfo.summary || 'Professional Summary'}
          </p>

          <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-500">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              >
                <Mail className="w-4 h-4" /> {personalInfo.email}
              </a>
            )}
            {personalInfo.phone && (
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              >
                <Phone className="w-4 h-4" /> {personalInfo.phone}
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> LinkedIn
              </a>
            )}
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> GitHub
              </a>
            )}
          </div>
        </div>
        {personalInfo.photo && (
          <img
            src={personalInfo.photo}
            alt={personalInfo.fullName}
            className="w-32 h-32 rounded-full object-cover border-4 border-slate-100 shadow-md shrink-0"
          />
        )}
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-700 mb-4 border-b flex items-center gap-2">
              Experience
            </h2>
            <div className="space-y-6">
              {experience.length > 0 ? (
                experience.map((exp, i) => (
                  <div key={i}>
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <div className="text-primary font-medium">
                      {exp.company} |{' '}
                      <span className="text-slate-500 text-sm">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="mt-2 text-slate-600 whitespace-pre-wrap">
                      {exp.description}
                    </p>
                  </div>
                ))
              ) : (
                <p className="italic text-slate-400">No experience listed.</p>
              )}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-700 mb-4 border-b">
              Education
            </h2>
            <div className="space-y-4">
              {education.length > 0 ? (
                education.map((edu, i) => (
                  <div key={i}>
                    <h3 className="text-lg font-semibold">{edu.school}</h3>
                    <div className="text-slate-600">
                      {edu.degree} -{' '}
                      <span className="text-slate-500">{edu.year}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="italic text-slate-400">No education listed.</p>
              )}
            </div>
          </section>
        </div>

        <div className="col-span-4 space-y-8 bg-slate-50 p-4 rounded-lg h-fit">
          <section>
            <h2 className="text-xl font-bold text-slate-700 mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.length > 0 ? (
                skills.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="italic text-slate-400">No skills listed.</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
