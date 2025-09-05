import React from 'react';
import { Star, Quote } from 'lucide-react';

const Reviews: React.FC = () => {
  const reviews = [
    {
      name: 'Grace Wanjiku',
      location: 'Nairobi, Kenya',
      rating: 5,
      review: 'CleanPro transformed my home completely! Their attention to detail is incredible. My kitchen and bathrooms have never looked better. The team was professional, punctual, and used eco-friendly products that are safe for my children.',
      service: 'Deep Cleaning',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'David Kimani',
      location: 'Mombasa, Kenya',
      rating: 5,
      review: 'Outstanding office cleaning service! Our workspace is always spotless when we arrive each morning. CleanPro has helped create a healthier work environment for our entire team. Highly recommend their commercial services.',
      service: 'Office Cleaning',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Mary Achieng',
      location: 'Kisumu, Kenya',
      rating: 5,
      review: 'I was amazed by their carpet cleaning service! They removed stains I thought were permanent. The carpets look brand new and smell fresh. The team was courteous and explained their process thoroughly.',
      service: 'Carpet Cleaning',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Samuel Mutua',
      location: 'Nakuru, Kenya',
      rating: 5,
      review: 'Excellent service from start to finish! They helped us with move-out cleaning and got our full deposit back. The booking process was smooth, and they arrived exactly on time. Will definitely use them again.',
      service: 'Move-out Cleaning',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Faith Njeri',
      location: 'Eldoret, Kenya',
      rating: 5,
      review: 'CleanPro saved my sanity! As a working mother of three, their regular home cleaning service has been a lifesaver. They are reliable, thorough, and my house always sparkles after their visit.',
      service: 'Home Cleaning',
      image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Peter Otieno',
      location: 'Thika, Kenya',
      rating: 5,
      review: 'Professional and efficient! They cleaned our new office space after construction and it was perfect. No dust, no debris - everything was pristine. Their post-construction cleaning service is top-notch.',
      service: 'Post-construction Cleaning',
      image: 'https://images.pexels.com/photos/2182969/pexels-photo-2182969.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="reviews" className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Here's what our satisfied customers across Kenya 
            have to say about our cleaning services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative"
            >
              <div className="absolute -top-3 -left-3 bg-blue-600 text-white p-2 rounded-full">
                <Quote size={16} />
              </div>
              
              <div className="flex items-center mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-bold text-gray-900">{review.name}</h3>
                  <p className="text-sm text-gray-600">{review.location}</p>
                </div>
              </div>

              <div className="flex items-center mb-3">
                <div className="flex mr-2">
                  {renderStars(review.rating)}
                </div>
                <span className="text-sm text-gray-600">({review.rating}.0)</span>
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed italic">
                "{review.review}"
              </p>

              <div className="border-t pt-4">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                  {review.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600 font-medium">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
                <div className="text-gray-600 font-medium">Average Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
                <div className="text-gray-600 font-medium">Customer Retention</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;