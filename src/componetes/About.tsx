import React from 'react';
import { Award, Users, Clock, Shield } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: <Award size={24} />, number: '10+', label: 'Years Experience' },
    { icon: <Users size={24} />, number: '500+', label: 'Happy Customers' },
    { icon: <Clock size={24} />, number: '24/7', label: 'Support Available' },
    { icon: <Shield size={24} />, number: '100%', label: 'Satisfaction Guaranteed' }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Why Choose CleanPro?
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                With over a decade of experience in professional cleaning services, 
                we've built our reputation on reliability, quality, and exceptional customer service.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our team of trained professionals uses eco-friendly products and state-of-the-art 
                equipment to ensure your space is not just clean, but healthy and safe for your 
                family or employees.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4">
                  <div className="text-blue-600 mb-2 flex justify-center">{stat.icon}</div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-900">Our Commitment</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">Licensed, bonded, and fully insured for your peace of mind</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">Eco-friendly cleaning products safe for children and pets</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">Flexible scheduling to fit your busy lifestyle</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">100% satisfaction guarantee on all services</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/6197119/pexels-photo-6197119.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Professional cleaning team"
              className="w-full h-96 lg:h-[500px] object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute -top-6 -right-6 bg-blue-600 text-white p-6 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">A+</div>
                <div className="text-sm">BBB Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;