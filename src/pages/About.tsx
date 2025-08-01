import React, { useRef, useEffect } from 'react';
import Footer from '../components/Footer';
import { Award, Users, Star, Target } from 'lucide-react';

const About: React.FC = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  const team = [
    {
      name: 'Ahmed Al-Mansouri',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'With over 15 years in real estate, Ahmed has built Abu Hills into a trusted name in premium property services.'
    },
    {
      name: 'Sarah Al-Zahra',
      role: 'Senior Property Advisor',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Sarah specializes in residential properties and has helped over 300 families find their dream homes.'
    },
    {
      name: 'Omar Hassan',
      role: 'Investment Specialist',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Omar focuses on investment properties and has generated exceptional returns for our investor clients.'
    },
    {
      name: 'Fatima Al-Rashid',
      role: 'Client Relations Manager',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Fatima ensures every client receives personalized attention and exceptional service throughout their journey.'
    }
  ];

  const values = [
    {
      icon: Star,
      title: 'Excellence',
      description: 'We strive for perfection in every detail, ensuring exceptional service and results.'
    },
    {
      icon: Users,
      title: 'Trust',
      description: 'Built on integrity and transparency, we create lasting relationships with our clients.'
    },
    {
      icon: Award,
      title: 'Innovation',
      description: 'Leading the industry with cutting-edge technology and innovative marketing strategies.'
    },
    {
      icon: Target,
      title: 'Results',
      description: 'Focused on delivering measurable outcomes that exceed client expectations.'
    }
  ];

  useEffect(() => {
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

    const elements = [teamRef.current, valuesRef.current];
    elements.forEach(el => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen pt-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] bg-cover bg-center bg-no-repeat" style={{
        backgroundImage: 'url(https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1920)'
      }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative h-full flex items-center justify-center text-center">
          <div className="max-w-4xl mx-auto px-4">
            <div className="inline-block mb-6">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Our Story</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 animate-fade-in">
              About Abu Hills
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 font-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Your trusted partner in premium real estate for over 12 years
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-block mb-4">
                  <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Our Journey</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900">
                  Our Story
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Founded in 2012 with a vision to provide exceptional real estate services, Abu Hills has grown 
                  from a local agency to a trusted name in premium property sales. Our journey began with a simple 
                  belief: every family deserves to find their perfect home.
                </p>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Today, we represent quality and trust in real estate, with a portfolio that spans 
                  premium properties in the region's most desirable locations. Our commitment to excellence 
                  and personalized service has earned us the trust of over 1,200 families and countless 
                  investors who value integrity and results.
                </p>
              </div>
              
              <div className="grid grid-cols-3 gap-6 text-center">
                <div className="p-6 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-4xl font-bold text-luxury-gold mb-3">$500M+</div>
                  <div className="text-gray-600 font-semibold">Total Sales</div>
                </div>
                <div className="p-6 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-4xl font-bold text-luxury-gold mb-3">1,200+</div>
                  <div className="text-gray-600 font-semibold">Properties Sold</div>
                </div>
                <div className="p-6 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="text-4xl font-bold text-luxury-gold mb-3">25+</div>
                  <div className="text-gray-600 font-semibold">Awards Won</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Luxury Office"
                className="rounded-3xl shadow-3xl hover:shadow-4xl transition-all duration-500 hover:-translate-y-2"
              />
              <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-full animate-float blur-xl" />
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br from-luxury-gold/20 to-yellow-500/10 rounded-full animate-float blur-lg" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 bg-gradient-to-b from-luxury-cream to-white relative overflow-hidden" ref={valuesRef}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Core Values</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The principles that guide everything we do and define who we are as a company.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {values.map((value, index) => (
              <div key={index} className="text-center group p-8 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-4">
                <div className="w-20 h-20 bg-gradient-to-br from-luxury-gold/20 to-yellow-500/10 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:from-luxury-gold/30 group-hover:to-yellow-500/20 transition-all duration-300 group-hover:scale-110">
                  <value.icon className="w-10 h-10 text-luxury-gold" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50" ref={teamRef}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Our Team</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-8">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The exceptional professionals who make luxury real estate dreams a reality.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((member, index) => (
              <div key={index} className="group text-center bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-4">
                <div className="relative mb-8 overflow-hidden rounded-3xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{member.name}</h3>
                <div className="text-luxury-gold font-semibold mb-6 text-lg">{member.role}</div>
                <p className="text-gray-600 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-32 bg-gradient-to-br from-luxury-dark via-black to-gray-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 relative">
            <div className="inline-block mb-4">
              <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Recognition</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-8">
              Awards & Recognition
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Our commitment to excellence has been recognized by industry leaders worldwide.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 relative">
            <div className="text-center group p-8 bg-white/5 backdrop-blur-sm rounded-3xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-luxury-gold/40 group-hover:to-yellow-500/30 transition-all duration-300 group-hover:scale-110">
                <Award className="w-12 h-12 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-bold mb-3">Luxury Real Estate Awards</h3>
              <p className="text-gray-400">Best Luxury Agency 2023</p>
            </div>
            
            <div className="text-center group p-8 bg-white/5 backdrop-blur-sm rounded-3xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-luxury-gold/40 group-hover:to-yellow-500/30 transition-all duration-300 group-hover:scale-110">
                <Star className="w-12 h-12 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-bold mb-3">Forbes Recognition</h3>
              <p className="text-gray-400">Top Real Estate Company</p>
            </div>
            
            <div className="text-center group p-8 bg-white/5 backdrop-blur-sm rounded-3xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-luxury-gold/40 group-hover:to-yellow-500/30 transition-all duration-300 group-hover:scale-110">
                <Users className="w-12 h-12 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-bold mb-3">Client Choice Awards</h3>
              <p className="text-gray-400">Excellence in Service</p>
            </div>
            
            <div className="text-center group p-8 bg-white/5 backdrop-blur-sm rounded-3xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-2">
              <div className="w-24 h-24 bg-gradient-to-br from-luxury-gold/30 to-yellow-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-luxury-gold/40 group-hover:to-yellow-500/30 transition-all duration-300 group-hover:scale-110">
                <Target className="w-12 h-12 text-luxury-gold" />
              </div>
              <h3 className="text-xl font-bold mb-3">Industry Innovation</h3>
              <p className="text-gray-400">Technology Pioneer Award</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-8">
            Ready to Work With Us?
          </h2>
          <p className="text-2xl mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
            Experience the difference that true luxury real estate expertise makes. 
            Let's discuss your property goals today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-black hover:bg-gray-800 text-white px-12 py-6 rounded-full font-bold text-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              Schedule Consultation
            </button>
            <button className="border-2 border-black hover:bg-black hover:text-white text-black px-12 py-6 rounded-full font-bold text-xl transition-all duration-300 hover:scale-105">
              View Our Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;