import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { ChevronDown } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroSlider: React.FC = () => {
  const swiperRef = useRef<any>(null);

  const slides = [
    {
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Welcome to Abu Hills',
      subtitle: 'Your gateway to premium real estate and luxury living',
      cta: 'Explore Properties'
    },
    {
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Premium Properties',
      subtitle: 'Discover exceptional homes in Abu Hills most desirable locations',
      cta: 'View Collection'
    },
    {
      image: 'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
      title: 'Expert Guidance',
      subtitle: 'Over 12 years of trusted real estate expertise and service',
      cta: 'Contact Us Today'
    }
  ];

  useEffect(() => {
    // Smooth scroll to next section
    const handleScrollDown = () => {
      const nextSection = document.getElementById('about-section');
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const scrollButton = document.getElementById('scroll-down-btn');
    if (scrollButton) {
      scrollButton.addEventListener('click', handleScrollDown);
    }

    return () => {
      if (scrollButton) {
        scrollButton.removeEventListener('click', handleScrollDown);
      }
    };
  }, []);

  return (
    <div className="relative h-screen overflow-hidden">
      <Swiper
        ref={swiperRef}
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          renderBullet: (index, className) => {
            return `<span class="${className} !bg-luxury-gold !w-3 !h-3 !opacity-50 hover:!opacity-100 transition-opacity duration-300"></span>`;
          },
        }}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        loop={true}
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full">
              {/* Background Image with Parallax Effect */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-110 transition-transform duration-7000"
                style={{ 
                  backgroundImage: `url(${slide.image})`,
                  transform: 'scale(1.1)',
                }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
              
              {/* Content */}
              <div className="relative h-full flex items-center justify-center text-center">
                <div className="max-w-4xl mx-auto px-4 animate-fade-in">
                  <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 animate-slide-up">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/90 mb-8 font-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    {slide.subtitle}
                  </p>
                  <button 
                    className="bg-luxury-gold hover:bg-luxury-gold/90 text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl animate-scale-in"
                    style={{ animationDelay: '0.4s' }}
                  >
                    {slide.cta}
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation */}
      <div className="swiper-button-prev-custom absolute left-8 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-all duration-300">
        <ChevronDown className="w-6 h-6 text-white rotate-90" />
      </div>
      <div className="swiper-button-next-custom absolute right-8 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-all duration-300">
        <ChevronDown className="w-6 h-6 text-white -rotate-90" />
      </div>

      {/* Scroll Down Indicator */}
      <div 
        id="scroll-down-btn"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer animate-float hover:scale-110 transition-transform duration-300"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
        </div>
        <ChevronDown className="w-6 h-6 text-white/70 mx-auto mt-2" />
      </div>

      {/* Social Links */}
      <div className="absolute left-8 bottom-8 space-y-4">
        <div className="w-px h-16 bg-white/30 mx-auto" />
        <div className="text-white/70 font-light text-sm rotate-90 origin-center">
          Follow Us
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;