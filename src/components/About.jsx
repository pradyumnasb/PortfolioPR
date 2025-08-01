import React from "react";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Summary & Highlights */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Professional Summary
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                I'm a passionate Full Stack Developer with expertise in the MERN
                stack, dedicated to building innovative web applications that
                solve real-world problems. My journey in software development is
                driven by curiosity and a commitment to continuous learning.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With hands-on experience in modern web technologies, I
                specialize in creating scalable, user-friendly applications that
                deliver exceptional user experiences. I thrive in collaborative
                environments and enjoy tackling complex technical challenges.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-6 rounded-xl">
                <h4 className="font-bold text-blue-900 mb-2">
                  Curious Mindset
                </h4>
                <p className="text-blue-700 text-sm">
                  Always exploring new tech and building from scratch
                </p>
              </div>
              <div className="bg-teal-50 p-6 rounded-xl">
                <h4 className="font-bold text-teal-900 mb-2">
                  Creative Learner
                </h4>
                <p className="text-teal-700 text-sm">
                  Draws inspiration from beautiful web layouts & ideas
                </p>
              </div>
              <div className="bg-orange-50 p-6 rounded-xl">
                <h4 className="font-bold text-orange-900 mb-2">Team Player</h4>
                <p className="text-orange-700 text-sm">
                  Loves working in teams and growing through collaboration
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl">
                <h4 className="font-bold text-green-900 mb-2">Visionary</h4>
                <p className="text-green-700 text-sm">
                  Dreams of building a company and growing with it
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Education */}
          {/* Right Column - Education */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 to-blue-900 text-white p-8 rounded-2xl">
              <div className="flex items-center mb-6">
                <div className="bg-blue-500 p-3 rounded-full mr-4">
                  <GraduationCap size={24} />
                </div>
                <h3 className="text-2xl font-bold">Education</h3>
              </div>

              <div className="space-y-8">
                {/* B.Tech */}
                <div>
                  <h4 className="text-xl font-semibold text-blue-300 mb-2">
                    B.Tech in Computer Science & Information Technology
                  </h4>
                  <div className="flex items-center text-blue-100 mb-2">
                    <MapPin size={16} className="mr-2" />
                    <span>ITER (SOA University), Bhubaneswar</span>
                  </div>
                  <div className="flex items-center text-blue-100 mb-2">
                    <Calendar size={16} className="mr-2" />
                    <span>2020 - 2024</span>
                  </div>
                  
                </div>

                {/* 12th */}
                <div>
                  <h4 className="text-xl font-semibold text-blue-300 mb-2">
                    Higher Secondary (12th)
                  </h4>
                  <div className="flex items-center text-blue-100 mb-2">
                    <MapPin size={16} className="mr-2" />
                    <span>Kendriya Vidyalaya No. 2, CRPF, Bhubaneswar</span>
                  </div>
                  <div className="flex items-center text-blue-100 mb-2">
                    <Calendar size={16} className="mr-2" />
                    <span>2019 - 2020</span>
                  </div>
                </div>

                {/* 10th */}
                <div>
                  <h4 className="text-xl font-semibold text-blue-300 mb-2">
                    Secondary (10th)
                  </h4>
                  <div className="flex items-center text-blue-100 mb-2">
                    <MapPin size={16} className="mr-2" />
                    <span>Kendriya Vidyalaya No. 2, CRPF, Bhubaneswar</span>
                  </div>
                  <div className="flex items-center text-blue-100 mb-2">
                    <Calendar size={16} className="mr-2" />
                    <span>2017 - 2018</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-500 to-blue-500 text-white p-6 rounded-xl">
              <h4 className="font-bold mb-2">What Drives Me</h4>
              <p className="text-sm leading-relaxed">
                I enjoy the process of building things with my own hands — it
                gives me a sense of purpose. Seeing beautiful websites inspires
                me to merge ideas and bring them to life in my own way. Working
                in teams helps me learn faster and collaborate better. I aim to
                keep growing, learning, and one day, build a company that grows
                with me.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
