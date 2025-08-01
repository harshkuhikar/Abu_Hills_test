import React, { useRef, useEffect } from 'react';
import HeroSlider from '../components/HeroSlider';
import PropertyCard from '../components/PropertyCard';
import PropertyDetailModal from '../components/PropertyDetailModal';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router-dom';
import { Star, Award, Users, Building, MapPin, Phone, Mail, CheckCircle } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const aboutRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const [selectedProperty, setSelectedProperty] = React.useState<any>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Featured properties from Abu Hills
  const featuredProperties = [
    {
      id: 1,
      title: 'Luxury Villa with Pool',
      price: '$2,850,000',
      location: 'Abu Hills Estate, Premium District',
      bedrooms: 5,
      bathrooms: 4,
      area: '4,200 sq ft',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true
    },
    {
      id: 2,
      title: 'Modern Family Home',
      price: '$1,950,000',
      location: 'Abu Hills Gardens, Residential Zone',
      bedrooms: 4,
      bathrooms: 3,
      area: '3,500 sq ft',
      image: 'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true
    },
    {
      id: 3,
      title: 'Executive Penthouse',
      price: '$3,200,000',
      location: 'Abu Hills Tower, City Center',
      bedrooms: 3,
      bathrooms: 3,
      area: '2,800 sq ft',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true
    }
  ];

  const handleViewDetails = (property: any) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleViewAllProperties = () => {
    navigate('/properties');
  };

  const testimonials = [
    {
      name: 'Ahmed Al-Rashid',
      role: 'Property Investor',
      content: 'Abu Hills provided exceptional service in finding our dream home. Their attention to detail and market knowledge is unmatched.',
      rating: 5,
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Sarah Johnson',
      role: 'Family Homeowner',
      content: 'The team at Abu Hills made our home buying journey smooth and stress-free. Highly professional and trustworthy.',
      rating: 5,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Michael Chen',
      role: 'Business Executive',
      content: 'Outstanding real estate expertise. They found us the perfect property that exceeded all our expectations.',
      rating: 5,
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  const stats = [
    { icon: Building, value: '500+', label: 'Properties Sold' },
    { icon: Users, value: '1,200+', label: 'Happy Families' },
    { icon: Award, value: '12+', label: 'Years Experience' },
    { icon: Star, value: '4.9', label: 'Client Rating' }
  ];

  const services = [
    {
      icon: Building,
      title: 'Property Sales',
      description: 'Expert guidance in buying and selling premium residential and commercial properties.'
    },
    {
      icon: MapPin,
      title: 'Location Analysis',
      description: 'Comprehensive market analysis and location insights to make informed investment decisions.'
    },
    {
      icon: Users,
      title: 'Client Advisory',
      description: 'Personalized consultation services tailored to your specific real estate needs and goals.'
    },
    {
      icon: Award,
      title: 'Property Management',
      description: 'Full-service property management solutions for investors and property owners.'
    }
  ];

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-slide-up');
        }
      });
    }, observerOptions);

    const elements = [aboutRef.current, featuredRef.current, statsRef.current, servicesRef.current];
    elements.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSlider />

      {/* About Section */}
      <section id="about-section" className="py-32 bg-gradient-to-b from-white to-gray-50" ref={aboutRef}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">About Abu Hills</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
                  Your Trusted Real Estate Partner
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Abu Hills has been a leading name in premium real estate for over 12 years. We specialize in 
                  connecting families and investors with exceptional properties that match their lifestyle and 
                  investment goals.
                </p>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Our commitment to excellence, market expertise, and personalized service has helped over 1,200 
                  families find their dream homes and assisted countless investors in building successful property portfolios.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-4xl font-bold text-luxury-gold mb-3">$500M+</div>
                  <div className="text-gray-600 font-semibold">Properties Sold</div>
                </div>
                <div className="text-center p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-4xl font-bold text-luxury-gold mb-3">98%</div>
                  <div className="text-gray-600 font-semibold">Client Satisfaction</div>
                </div>
              </div>
              
              <button className="bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-black px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                Learn More About Us
              </button>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <img
                  src="https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Luxury Property Interior"
                  className="rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2"
                />
                <img
                  src="https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Modern Architecture"
                  className="rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 mt-12"
                />
              </div>
              
              {/* Floating Element */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-full animate-float blur-xl" />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-gradient-to-br from-luxury-gold/20 to-yellow-500/10 rounded-full animate-float blur-lg" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" ref={servicesRef}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Our Services</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8">
              Comprehensive Real Estate Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From property sales to investment advisory, we provide end-to-end real estate services 
              tailored to meet your specific needs and objectives.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 group border border-gray-100">
                <div className="w-20 h-20 bg-gradient-to-br from-luxury-gold/20 to-yellow-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:from-luxury-gold/30 group-hover:to-yellow-500/20 transition-all duration-300 group-hover:scale-110">
                  <service.icon className="w-10 h-10 text-luxury-gold" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50" ref={featuredRef}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Featured Properties</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8">
              Premium Properties Available Now
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover our handpicked selection of exceptional properties, each offering unique features 
              and prime locations in Abu Hills' most desirable neighborhoods.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {featuredProperties.map((property) => (
              <PropertyCard 
                key={property.id} 
                {...property} 
                onViewDetails={() => handleViewDetails(property)}
              />
            ))}
          </div>
          
          <div className="text-center mt-16">
            <button 
              onClick={handleViewAllProperties}
              className="bg-gradient-to-r from-gray-900 to-black hover:from-luxury-gold hover:to-yellow-500 text-white hover:text-black px-12 py-5 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-gradient-to-br from-luxury-dark via-black to-gray-900 text-white relative overflow-hidden" ref={statsRef}>
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 relative">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Our Achievements</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-8">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Our track record speaks for itself. These numbers represent years of dedication, 
              expertise, and successful partnerships with our valued clients.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 relative">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group p-8 bg-white/5 backdrop-blur-sm rounded-3xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
                <div className="w-24 h-24 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:from-luxury-gold/40 group-hover:to-yellow-500/30 transition-all duration-300 group-hover:scale-110">
                  <stat.icon className="w-12 h-12 text-luxury-gold" />
                </div>
                <div className="text-5xl font-bold text-luxury-gold mb-4">{stat.value}</div>
                <div className="text-gray-300 font-semibold text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 bg-gradient-to-b from-luxury-cream to-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Abu Hills Team"
                className="rounded-3xl shadow-3xl hover:shadow-4xl transition-all duration-500 hover:-translate-y-2"
              />
              <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-luxury-gold to-yellow-500 rounded-2xl flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">Award Winning</div>
                    <div className="text-gray-600">Real Estate Agency</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Why Choose Abu Hills</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
                  Experience That Makes the Difference
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  With over 12 years of experience in the real estate market, Abu Hills has established 
                  itself as a trusted partner for property buyers, sellers, and investors.
                </p>
              </div>
              
              <div className="space-y-6">
                {[
                  'Expert market knowledge and analysis',
                  'Personalized service for every client',
                  'Extensive network of premium properties',
                  'Transparent and honest communication',
                  'Post-sale support and assistance'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                    <CheckCircle className="w-8 h-8 text-luxury-gold flex-shrink-0" />
                    <span className="text-gray-700 font-semibold text-lg">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-black px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                Schedule a Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Client Testimonials</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it. Here's what our satisfied clients have to say 
              about their experience working with Abu Hills.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 border border-gray-100">
                <div className="flex items-center mb-8">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-luxury-gold fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-600 mb-8 italic leading-relaxed text-lg">"{testimonial.content}"</p>
                
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-luxury-gold/20"
                  />
                  <div>
                    <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                    <div className="text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-32 bg-gradient-to-br from-luxury-dark via-black to-gray-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-luxury-gold/5 to-transparent" />
          <div className="absolute top-20 right-20 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center relative">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Get In Touch</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-serif font-bold leading-tight">
                Ready to Find Your Dream Property?
              </h2>
              <p className="text-2xl text-gray-300 leading-relaxed">
                Let our expert team guide you through every step of your real estate journey. 
                From initial consultation to closing, we're here to help.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-6 p-6 bg-white/5 backdrop-blur-sm rounded-2xl">
                  <div className="w-16 h-16 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-2xl flex items-center justify-center">
                    <Phone className="w-8 h-8 text-luxury-gold" />
                  </div>
                  <div>
                    <div className="font-bold text-xl">Call Us Today</div>
                    <div className="text-gray-300 text-lg">+971 4 123 4567</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 p-6 bg-white/5 backdrop-blur-sm rounded-2xl">
                  <div className="w-16 h-16 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-2xl flex items-center justify-center">
                    <Mail className="w-8 h-8 text-luxury-gold" />
                  </div>
                  <div>
                    <div className="font-bold text-xl">Email Us</div>
                    <div className="text-gray-300 text-lg">info@abuhills.com</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col space-y-6">
              <button className="bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-black px-12 py-6 rounded-full font-bold transition-all duration-300 hover:scale-105 text-xl shadow-2xl">
                Schedule Free Consultation
              </button>
              <button 
                onClick={handleViewAllProperties}
                className="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-12 py-6 rounded-full font-bold transition-all duration-300 hover:scale-105 text-xl"
              >
                Browse Properties
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Property Detail Modal */}
      <PropertyDetailModal
        property={selectedProperty}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;