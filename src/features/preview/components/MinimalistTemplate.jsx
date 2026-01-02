import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export const MinimalistTemplate = ({ data }) => {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    skills = [],
  } = data;

  return (
    <div className="bg-white text-gray-900 h-full min-h-[1100px] w-full p-12 max-w-4xl mx-auto">
      {/* Header - Ultra minimal */}
      <header className="mb-12 flex justify-between items-start">
        <div>
          <h1 className="text-5xl font-light tracking-tight text-gray-900 mb-3">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <div className="h-px bg-gray-900 w-20 mb-6"></div>
          <p className="text-gray-600 leading-relaxed max-w-2xl">
            {personalInfo.summary}
          </p>
        </div>

        {personalInfo.photo && (
          <img
            src={personalInfo.photo}
            alt={personalInfo.fullName}
            className="w-24 h-24 object-cover grayscale opacity-90"
          />
        )}
      </header>

      {/* Contact - Inline */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600 mb-12">
        {personalInfo.email && (
          <a
            href={`mailto:${personalInfo.email}`}
            className="hover:text-gray-900"
          >
            {personalInfo.email}
          </a>
        )}
        {personalInfo.phone && (
          <a href={`tel:${personalInfo.phone}`} className="hover:text-gray-900">
            {personalInfo.phone}
          </a>
        )}
        {personalInfo.linkedin && (
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900"
          >
            LinkedIn
          </a>
        )}
        {personalInfo.github && (
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900"
          >
            GitHub
          </a>
        )}
      </div>

      {/* Experience */}
      <section className="mb-12">
        <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-6">
          Experience
        </h2>
        <div className="space-y-8">
          {experience.map((exp, i) => (
            <div key={i}>
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-lg font-medium">{exp.role}</h3>
                <span className="text-sm text-gray-500">{exp.duration}</span>
              </div>
              <p className="text-gray-600 mb-2">{exp.company}</p>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-12">
        <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-6">
          Education
        </h2>
        {education.map((edu, i) => (
          <div key={i} className="mb-4">
            <div className="flex justify-between items-baseline">
              <h3 className="font-medium">{edu.degree}</h3>
              <span className="text-sm text-gray-500">{edu.year}</span>
            </div>
            <p className="text-gray-600">{edu.school}</p>
          </div>
        ))}
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-6">
          Skills
        </h2>
        <p className="text-gray-700">{skills.join(' • ')}</p>
      </section>
    </div>
  );
};
