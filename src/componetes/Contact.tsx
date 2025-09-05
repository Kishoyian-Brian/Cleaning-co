import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      details: ['(555) 123-4567', '(555) 987-6543'],
      description: 'Call us for immediate assistance'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email',
      details: ['info@cleanpro.com', 'support@cleanpro.com'],
      description: 'Send us a message anytime'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Address',
      details: ['123 Clean Street', 'Fresh City, FC 12345'],
      description: 'Visit our office location'
    },
    {
      icon: <Clock size={24} />,
      title: 'Hours',
      details: ['Mon-Fri: 7AM - 7PM', 'Sat-Sun: 8AM - 5PM'],
      description: 'We\'re here when you need us'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to experience the CleanPro difference? Contact us today for a free quote 
            or to schedule your cleaning service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div key={index} className="text-center group">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {info.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
              <div className="space-y-1 mb-2">
                {info.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="text-gray-800 font-medium">{detail}</p>
                ))}
              </div>
              <p className="text-gray-600 text-sm">{info.description}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose CleanPro?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Licensed & Insured</h4>
                    <p className="text-gray-600">Fully licensed, bonded, and insured for your peace of mind.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Eco-Friendly Products</h4>
                    <p className="text-gray-600">Safe, non-toxic cleaning products for your family and pets.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Satisfaction Guarantee</h4>
                    <p className="text-gray-600">100% satisfaction guaranteed or we'll make it right.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Flexible Scheduling</h4>
                    <p className="text-gray-600">We work around your schedule, including evenings and weekends.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Emergency Cleaning Services</h3>
              <p className="text-gray-700 mb-4">
                Need immediate assistance? We offer emergency cleaning services for unexpected situations. 
                Call us 24/7 for urgent cleaning needs.
              </p>
              <a
                href="tel:(555)123-4567"
                className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                <Phone size={16} className="mr-2" />
                Call Emergency Line
              </a>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Service Areas</h3>
            <p className="text-gray-600 mb-6">
              We proudly serve the following areas with our professional cleaning services:
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900">Primary Areas:</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Fresh City</li>
                  <li>• Clean Heights</li>
                  <li>• Sparkle Valley</li>
                  <li>• Bright Hills</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900">Extended Areas:</h4>
                <ul className="space-y-1 text-gray-700">
                  <li>• Pure Springs</li>
                  <li>• Crystal Lake</li>
                  <li>• Tidy Town</li>
                  <li>• Neat Neighborhood</li>
                </ul>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">
              Don't see your area listed? Contact us - we may still be able to serve your location!
            </p>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">Free Estimates Available</h4>
              <p className="text-gray-600 text-sm">
                Get a personalized quote for your cleaning needs. We offer free, no-obligation estimates 
                for all our services.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;