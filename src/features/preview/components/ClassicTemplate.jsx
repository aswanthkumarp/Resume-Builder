export const ClassicTemplate = ({ data }) => {
  const {
    personalInfo = {},
    education = [],
    experience = [],
    skills = [],
  } = data;

  return (
    <div className="bg-white font-serif text-gray-900 h-full min-h-[1100px] w-full p-12 max-w-4xl mx-auto print:p-0">
      <header className="text-center border-b-2 border-slate-300 pb-6 mb-6">
        {personalInfo.photo && (
          <img
            src={personalInfo.photo}
            alt={personalInfo.fullName}
            className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border border-slate-200"
          />
        )}
        <h1 className="text-3xl font-serif font-bold text-slate-800">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <div className="mt-3 text-sm flex justify-center gap-4 text-gray-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
        </div>
        <p className="mt-4 text-justify leading-relaxed max-w-2xl mx-auto">
          {personalInfo.summary}
        </p>
      </header>

      <section className="mb-8">
        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">
          Experience
        </h2>
        <div className="space-y-6">
          {experience.map((exp, i) => (
            <div key={i}>
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="font-bold text-lg">{exp.company}</h3>
                <span className="text-sm italic">{exp.duration}</span>
              </div>
              <div className="italic mb-2">{exp.role}</div>
              <p className="text-sm leading-relaxed text-gray-700">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">
          Education
        </h2>
        {education.map((edu, i) => (
          <div key={i} className="mb-3">
            <div className="flex justify-between">
              <h3 className="font-bold">{edu.school}</h3>
              <span>{edu.year}</span>
            </div>
            <div>{edu.degree}</div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-lg font-bold uppercase border-b border-gray-300 mb-4 pb-1">
          Skills & Capabilities
        </h2>
        <div className="text-sm leading-7">{skills.join(' • ')}</div>
      </section>
    </div>
  );
};
