import React from 'react';
import { Award, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: 'Java Basics',
      issuer: 'LIT Bhubaneswar',
      description:
        'Fundamental concepts of Java programming including OOP principles, data structures, and basic algorithms.',
      date: '2023',
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Python Programming',
      issuer: 'GeeksforGeeks',
      description:
        'Comprehensive Python programming course covering syntax, data structures, and programming paradigms.',
      date: '2024',
      color: 'from-green-500 to-blue-500',
    },
    {
      title: 'Automation Testing',
      issuer: 'GeeksforGeeks',
      description:
        'Advanced testing methodologies, automated testing frameworks, and quality assurance practices.',
      date: '2025',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Certifications</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Continuous learning and professional development through recognized certifications.
          </p>
        </div>

        {/* Certification Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${cert.color} p-6 text-white`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-white/20 p-3 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Award size={24} />
                  </div>
                  <span className="text-white/80 text-sm font-medium">{cert.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                <p className="text-white/90 font-medium">{cert.issuer}</p>
              </div>

              {/* Body */}
              <div className="p-6">
                <p className="text-gray-600 leading-relaxed mb-6">{cert.description}</p>
                <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors duration-300">
                  <ExternalLink size={16} />
                  View Certificate
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Learning Philosophy */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-teal-50 p-8 rounded-2xl">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Commitment to Continuous Learning
            </h3>
            <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto">
              I believe that technology evolves rapidly, and staying current with the latest trends and best practices
              is essential. These certifications represent my commitment to professional growth and my dedication to
              delivering cutting-edge solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
