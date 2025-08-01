import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  propertyType: string;
  budget: string;
}

const Contact: React.FC = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Form data:', data);
      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+971 4 123 4567', '+971 50 123 4567'],
      description: 'Available 24/7 for urgent inquiries'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@abuhills.com', 'sales@abuhills.com'],
      description: 'We respond within 2 hours'
    },
    {
      icon: MapPin,
      title: 'Office',
      details: ['Abu Hills Business Center', 'Sheikh Zayed Road, Dubai'],
      description: 'Visit our exclusive showroom'
    },
    {
      icon: Clock,
      title: 'Hours',
      details: ['Mon-Fri: 9:00 AM - 7:00 PM', 'Sat-Sun: 10:00 AM - 6:00 PM'],
      description: 'Extended hours by appointment'
    }
  ];

  const propertyTypes = [
    'Villa',
    'Penthouse',
    'Townhouse',
    'Condo',
    'Apartment',
    'Investment Property'
  ];

  const budgetRanges = [
    'Under $1M',
    '$1M - $2M',
    '$2M - $5M',
    '$5M - $10M',
    'Over $10M'
  ];

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-cover bg-center bg-no-repeat" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1920)'
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative h-full flex items-center justify-center text-center">
          <div className="max-w-4xl mx-auto px-4">
            <div className="inline-block mb-6">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Get In Touch</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-serif font-bold text-white mb-8 animate-fade-in">
              Contact Us
            </h1>
            <p className="text-2xl text-white/90 font-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Ready to find your dream property? Let's start the conversation.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-24">
          <div className="grid lg:grid-cols-3 gap-20">
          {/* Contact Information */}
            <div className="lg:col-span-1 space-y-10">
            <div>
                <h2 className="text-4xl font-serif font-bold text-gray-900 mb-8">
                Get In Touch
              </h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-10">
                Our team of luxury real estate experts is here to help you find the perfect property. 
                Contact us today to schedule a consultation.
              </p>
            </div>

              <div className="space-y-8">
              {contactInfo.map((info, index) => (
                  <div key={index} className="group p-6 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-start space-x-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-luxury-gold/20 to-yellow-500/10 rounded-2xl flex items-center justify-center group-hover:from-luxury-gold/30 group-hover:to-yellow-500/20 transition-all duration-300 group-hover:scale-110">
                        <info.icon className="w-8 h-8 text-luxury-gold" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 mb-3 text-xl">{info.title}</h3>
                      {info.details.map((detail, i) => (
                          <p key={i} className="text-gray-700 mb-2 text-lg">{detail}</p>
                      ))}
                        <p className="text-gray-500">{info.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
              <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl h-80 flex items-center justify-center shadow-lg">
              <div className="text-center">
                  <MapPin className="w-16 h-16 text-gray-500 mx-auto mb-6" />
                  <p className="text-gray-600 text-xl font-semibold">Interactive Map</p>
                  <p className="text-gray-500">Dubai, UAE</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-2xl p-12">
                <h3 className="text-3xl font-serif font-bold text-gray-900 mb-10">
                Send us a Message
              </h3>

              {submitStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 animate-slide-up">
                    <p className="text-green-800 text-lg">Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.</p>
                </div>
              )}

              {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8 animate-slide-up">
                    <p className="text-red-800 text-lg">Sorry, there was an error sending your message. Please try again.</p>
                </div>
              )}

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Name and Email */}
                  <div className="grid md:grid-cols-2 gap-8">
                  <div>
                      <label className="block font-semibold text-gray-700 mb-3 text-lg">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 text-lg"
                      placeholder="Your full name"
                    />
                    {errors.name && (
                        <p className="text-red-500 mt-2">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                      <label className="block font-semibold text-gray-700 mb-3 text-lg">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email address'
                        }
                      })}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 text-lg"
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                        <p className="text-red-500 mt-2">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Phone and Subject */}
                  <div className="grid md:grid-cols-2 gap-8">
                  <div>
                      <label className="block font-semibold text-gray-700 mb-3 text-lg">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      {...register('phone')}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 text-lg"
                        placeholder="+971 50 123 4567"
                    />
                  </div>

                  <div>
                      <label className="block font-semibold text-gray-700 mb-3 text-lg">
                      Subject *
                    </label>
                    <input
                      type="text"
                      {...register('subject', { required: 'Subject is required' })}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 text-lg"
                      placeholder="How can we help you?"
                    />
                    {errors.subject && (
                        <p className="text-red-500 mt-2">{errors.subject.message}</p>
                    )}
                  </div>
                </div>

                {/* Property Type and Budget */}
                  <div className="grid md:grid-cols-2 gap-8">
                  <div>
                      <label className="block font-semibold text-gray-700 mb-3 text-lg">
                      Property Type
                    </label>
                    <select
                      {...register('propertyType')}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 text-lg"
                    >
                      <option value="">Select property type</option>
                      {propertyTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                      <label className="block font-semibold text-gray-700 mb-3 text-lg">
                      Budget Range
                    </label>
                    <select
                      {...register('budget')}
                        className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 text-lg"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map(range => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                    <label className="block font-semibold text-gray-700 mb-3 text-lg">
                    Message *
                  </label>
                  <textarea
                    {...register('message', { required: 'Message is required' })}
                      rows={8}
                      className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 resize-none text-lg"
                    placeholder="Tell us about your requirements, preferences, or any questions you have..."
                  />
                  {errors.message && (
                      <p className="text-red-500 mt-2">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold disabled:from-gray-400 disabled:to-gray-500 text-black font-bold py-6 rounded-2xl transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed flex items-center justify-center space-x-3 text-xl shadow-lg"
                >
                  {isSubmitting ? (
                    <>
                        <div className="w-6 h-6 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                        <Send className="w-6 h-6" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* FAQ Section */}
        <section className="py-24 bg-gradient-to-b from-luxury-cream to-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block mb-4">
                <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">FAQ</span>
              </div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Quick answers to common questions about our luxury real estate services.
            </p>
          </div>

            <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                question: 'How do you determine property values?',
                answer: 'We use comprehensive market analysis, recent comparable sales, property conditions, and current market trends to provide accurate valuations.'
              },
              {
                question: 'What makes your service different?',
                answer: 'Our personalized approach, extensive network, and decades of luxury real estate experience ensure exceptional service and results for every client.'
              },
              {
                question: 'Do you work with international clients?',
                answer: 'Yes, we have extensive experience working with international buyers and sellers, providing comprehensive support throughout the process.'
              },
              {
                question: 'What areas do you cover?',
                answer: 'We specialize in luxury properties across Beverly Hills, Manhattan, Malibu, Miami, and other premium locations worldwide.'
              }
            ].map((faq, index) => (
                <div key={index} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <h3 className="font-bold text-gray-900 mb-4 text-xl">{faq.question}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Contact;