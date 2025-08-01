import React from 'react';
import {
  Building,
  Calendar,
  Users,
  TrendingUp,
  Code,
  Database,
} from 'lucide-react';

const Experience = () => {
  const achievements = [
    {
      icon: <TrendingUp size={20} />,
      title: 'Performance Optimization',
      description:
        'Reduced page load time by 30% through code optimization and efficient resource management',
      color: 'text-green-600 bg-green-100',
    },
    {
      icon: <Users size={20} />,
      title: 'User Authentication',
      description:
        'Implemented robust JWT authentication system serving 500+ active users',
      color: 'text-blue-600 bg-blue-100',
    },
    {
      icon: <Database size={20} />,
      title: 'Database Optimization',
      description:
        'Improved backend response time by 35% with optimized MongoDB queries',
      color: 'text-orange-600 bg-orange-100',
    },
    {
      icon: <Code size={20} />,
      title: 'API Development',
      description:
        'Developed comprehensive REST APIs with proper error handling and validation',
      color: 'text-purple-600 bg-purple-100',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Work Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional journey developing scalable web applications and delivering impactful solutions.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-teal-500 rounded-full hidden lg:block"></div>

          <div className="relative">
            <div className="lg:flex lg:items-center lg:justify-center">
              <div className="lg:w-1/2 lg:pr-12">
                <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300">
                  {/* Company Info */}
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-to-r from-blue-500 to-teal-500 p-3 rounded-xl mr-4">
                      <Building size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Full Stack Developer (MERN)
                      </h3>
                      <p className="text-lg text-blue-600 font-semibold">
                        Tetra Trion Technologies Pvt. Ltd.
                      </p>
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center mb-6 text-gray-600">
                    <Calendar size={18} className="mr-2" />
                    <span className="font-medium">
                      September 2024 - February 2025
                    </span>
                  </div>

                  {/* Role Summary */}
                  <p className="text-gray-700 leading-relaxed mb-6">
                    Developed and maintained full-stack web applications using the MERN stack,
                    focusing on performance optimization, user experience, and scalable architecture.
                    Collaborated with cross-functional teams to deliver high-quality solutions.
                  </p>

                  {/* Technologies Used */}
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-900 mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'JWT'].map(
                        (tech, index) => (
                          <span
                            key={index}
                            className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {tech}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline Dot */}
              <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full border-4 border-white shadow-lg"></div>
            </div>
          </div>
        </div>

        {/* Key Achievements */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Key Achievements
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${item.color}`}
                >
                  {item.icon}
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Developed */}
        <div className="mt-16 bg-gradient-to-r from-gray-900 to-blue-900 text-white p-8 rounded-2xl">
          <h3 className="text-2xl font-bold mb-6 text-center">
            Skills Developed During Experience
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold text-blue-300 mb-3">Technical Skills</h4>
              <ul className="space-y-2 text-blue-100">
                <li>• Advanced React.js patterns</li>
                <li>• RESTful API design</li>
                <li>• Database optimization</li>
                <li>• Authentication systems</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-teal-300 mb-3">Soft Skills</h4>
              <ul className="space-y-2 text-teal-100">
                <li>• Team collaboration</li>
                <li>• Problem-solving</li>
                <li>• Code review processes</li>
                <li>• Agile methodologies</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-orange-300 mb-3">Tools & Practices</h4>
              <ul className="space-y-2 text-orange-100">
                <li>• Git version control</li>
                <li>• API testing with Postman</li>
                <li>• Performance monitoring</li>
                <li>• Code documentation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
