import React from 'react';
import { Home, Building, Sparkles, RotateCcw } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Home size={32} />,
      title: 'Home Cleaning',
      description: 'Comprehensive residential cleaning for all rooms, including kitchens, bathrooms, bedrooms, and living areas.',
      features: ['Regular maintenance', 'Deep cleaning', 'Move-in/out cleaning', 'Custom schedules'],
      price: 'Starting at $80'
    },
    {
      icon: <Building size={32} />,
      title: 'Office Cleaning',
      description: 'Professional commercial cleaning services to maintain a healthy and productive workspace.',
      features: ['Daily office cleaning', 'Sanitization', 'Waste management', 'Window cleaning'],
      price: 'Starting at $120'
    },
    {
      icon: <Sparkles size={32} />,
      title: 'Deep Cleaning',
      description: 'Intensive cleaning service that reaches every corner and surface for a truly spotless result.',
      features: ['Detailed cleaning', 'Behind appliances', 'Light fixtures', 'Baseboards & trim'],
      price: 'Starting at $150'
    },
    {
      icon: <RotateCcw size={32} />,
      title: 'Carpet Cleaning',
      description: 'Professional carpet and upholstery cleaning to remove stains, odors, and allergens.',
      features: ['Steam cleaning', 'Stain removal', 'Odor elimination', 'Fabric protection'],
      price: 'Starting at $60'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Cleaning Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We offer comprehensive cleaning solutions tailored to your needs. 
            From regular maintenance to deep cleaning, we've got you covered.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="border-t pt-4">
                <p className="text-blue-600 font-bold text-lg">{service.price}</p>
                <button className="mt-3 w-full bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 py-2 px-4 rounded-lg font-medium transition-all duration-200">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;