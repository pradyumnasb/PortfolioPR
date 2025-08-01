import React from 'react';
import { ExternalLink, Github, Users, BookOpen, Home } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Interactive Online Learning Platform',
      description:
        'A comprehensive educational platform with JWT + OAuth authentication, course CRUD operations, multimedia content support, and responsive UI design.',
      icon: <BookOpen size={32} />,
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT'],
      features: [
        'Secure user authentication with JWT + OAuth',
        'Complete course management system (CRUD)',
        'Multimedia content support',
        'Responsive and intuitive UI',
        'Real-time user interactions',
      ],
      github: 'https://github.com/pradyumnasb/exam-project',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Real Estate Platform',
      description:
        'A modern real estate application featuring property listings, secure authentication, advanced search filters, and UX-focused design for seamless property browsing.',
      icon: <Home size={32} />,
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
      features: [
        'Property listing management',
        'Secure user authentication',
        'Advanced search and filter options',
        'UX-focused design approach',
        'Mobile-responsive interface',
      ],
      github: 'https://github.com/pradyumnasb/Estate_App',
      color: 'from-teal-500 to-teal-600',
      bgColor: 'bg-teal-50',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing innovative web applications built with modern technologies and best practices.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${project.color} p-8 text-white`}>
                <div className="flex items-center mb-4">
                  <div className="bg-white/20 p-3 rounded-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                    {project.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                </div>
                <p className="text-white/90 leading-relaxed">{project.description}</p>
              </div>

              {/* Body */}
              <div className="p-8">
                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg transition-colors duration-300 font-medium"
                  >
                    <Github size={18} />
                    View Code
                  </a>
                  
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">Want to see more?</h3>
            <p className="mb-6 text-blue-100">
              Check out my GitHub profile for additional projects and contributions.
            </p>
            <a
              href="https://github.com/pradyumnasb"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
            >
              <Github size={20} />
              Visit GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
