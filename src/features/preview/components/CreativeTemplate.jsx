import { Mail, Phone, Linkedin, Github } from 'lucide-react';

export const CreativeTemplate = ({ data }) => {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    skills = [],
  } = data;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-blue-50 text-gray-900 h-full min-h-[1100px] w-full p-8 print:bg-white">
      <div className="bg-white rounded-2xl shadow-2xl p-8 print:shadow-none print:rounded-none">
        {/* Header with gradient */}
        <header className="relative pb-8 mb-8">
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full opacity-20 -z-10"></div>
          <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-lg text-gray-600 mb-4">{personalInfo.summary}</p>

          <div className="flex flex-wrap gap-3 text-sm">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1 text-purple-600 hover:text-purple-800"
              >
                <Mail className="w-4 h-4" /> {personalInfo.email}
              </a>
            )}
            {personalInfo.phone && (
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-1 text-purple-600 hover:text-purple-800"
              >
                <Phone className="w-4 h-4" /> {personalInfo.phone}
              </a>
            )}
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-purple-600 hover:text-purple-800"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            )}
            {personalInfo.github && (
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-purple-600 hover:text-purple-800"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
            )}
          </div>

          {personalInfo.photo && (
            <div className="absolute top-0 right-0">
              <img
                src={personalInfo.photo}
                alt={personalInfo.fullName}
                className="w-32 h-32 rounded-lg object-cover shadow-lg rotate-3 border-4 border-white"
              />
            </div>
          )}
        </header>

        {/* Two Column Layout */}
        <div className="grid grid-cols-3 gap-8">
          {/* Left Sidebar */}
          <div className="col-span-1 space-y-6">
            <section>
              <h2 className="text-xl font-bold text-purple-700 mb-3 pb-2 border-b-2 border-purple-200">
                Skills
              </h2>
              <div className="space-y-2">
                {skills.map((skill, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-r from-purple-100 to-blue-100 px-3 py-1.5 rounded-lg text-sm font-medium text-purple-900"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-purple-700 mb-3 pb-2 border-b-2 border-purple-200">
                Education
              </h2>
              {education.map((edu, i) => (
                <div key={i} className="mb-4">
                  <h3 className="font-bold text-sm">{edu.degree}</h3>
                  <p className="text-sm text-gray-600">{edu.school}</p>
                  <p className="text-xs text-gray-500">{edu.year}</p>
                </div>
              ))}
            </section>
          </div>

          {/* Main Content */}
          <div className="col-span-2">
            <section>
              <h2 className="text-2xl font-bold text-purple-700 mb-4 pb-2 border-b-2 border-purple-200">
                Experience
              </h2>
              <div className="space-y-6">
                {experience.map((exp, i) => (
                  <div key={i}>
                    <h3 className="text-lg font-bold text-gray-900">
                      {exp.role}
                    </h3>
                    <div className="text-purple-600 font-semibold text-sm mb-2">
                      {exp.company} • {exp.duration}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
