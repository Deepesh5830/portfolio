import React from 'react';

const skillGroups = [
  { title: 'Frontend', skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'HTML5', 'CSS', 'Bootstrap', 'Tailwind CSS', 'Material UI', 'Redux', 'Context API', 'Responsive Design'] },
  { title: 'Backend', skills: ['Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Databases', skills: ['MongoDB', 'MySQL'] },
  { title: 'Cloud & Deployment', skills: ['Hostinger VPS', 'AWS', 'Google Cloud Platform', 'CI/CD Pipelines'] },
  { title: 'Tools', skills: ['Git', 'GitHub', 'Postman'] },
];

const MySkills = () => (
  <div className="max-w-[1120px] w-full mx-auto py-10 px-4">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {skillGroups.map((group) => (
        <section key={group.title} className="rounded-xl border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-xl font-bold text-yellow-400 mb-4">{group.title}</h2>
          <div className="flex flex-wrap gap-2">
            {group.skills.map((skill) => <span key={skill} className="rounded-full border border-white/15 px-3 py-2 text-sm text-gray-200">{skill}</span>)}
          </div>
        </section>
      ))}
    </div>
  </div>
);

export default MySkills;
