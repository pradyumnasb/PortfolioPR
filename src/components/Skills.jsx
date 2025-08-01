import React from 'react';
import { Code, Database, Globe, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code size={24} />,
      title: 'Languages',
      skills: ['JavaScript', 'Java', 'Python'],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <Globe size={24} />,
      title: 'Frontend',
      skills: ['React.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: <Database size={24} />,
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'MongoDB'],
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: <Wrench size={24} />,
      title: 'Tools',
      skills: ['Git', 'GitHub', 'Postman', 'Multer', 'Nodemailer'],
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks for building robust web applications.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div
                className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {category.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {category.title}
              </h3>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="bg-gray-50 rounded-lg px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 transition-colors duration-200"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Additional Expertise</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'JWT Authentication', 'OAuth', 'Responsive Design', 'API Development',
              'Database Design', 'Performance Optimization', 'Version Control',
              'Agile Development', 'Problem Solving', 'Team Collaboration',
            ].map((skill, index) => (
              <span
                key={index}
                className="bg-white text-gray-700 px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-blue-500"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
