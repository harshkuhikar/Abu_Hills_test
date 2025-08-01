import React from 'react';
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';

interface PropertyCardProps {
  id: number;
  title: string;
  price: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  featured?: boolean;
  onViewDetails?: () => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  id,
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  image,
  featured = false,
  onViewDetails
}) => {
  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-4 border border-gray-100">
      {/* Image Container */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-6 left-6 bg-gradient-to-r from-luxury-gold to-yellow-500 text-black px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            Featured
          </div>
        )}
        
        {/* Like Button */}
        <button className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-luxury-gold/30 transition-all duration-300 hover:scale-110">
          <Heart className="w-6 h-6 text-white hover:text-luxury-gold" />
        </button>
        
        {/* Price */}
        <div className="absolute bottom-6 left-6">
          <div className="bg-black/60 backdrop-blur-sm text-white px-6 py-3 rounded-full shadow-lg">
            <span className="text-3xl font-bold">{price}</span>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-luxury-gold transition-colors duration-300">
          {title}
        </h3>
        
        <div className="flex items-center text-gray-600 mb-6">
          <MapPin className="w-5 h-5 mr-3" />
          <span className="text-lg">{location}</span>
        </div>
        
        {/* Property Details */}
        <div className="flex items-center justify-between text-gray-600 mb-8">
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <Bed className="w-5 h-5 mr-2" />
              <span className="font-semibold">{bedrooms}</span>
            </div>
            <div className="flex items-center">
              <Bath className="w-5 h-5 mr-2" />
              <span className="font-semibold">{bathrooms}</span>
            </div>
            <div className="flex items-center">
              <Square className="w-5 h-5 mr-2" />
              <span className="font-semibold">{area}</span>
            </div>
          </div>
        </div>
        
        {/* CTA Button */}
        <button 
          onClick={onViewDetails}
          className="w-full bg-gradient-to-r from-gray-100 to-gray-200 hover:from-luxury-gold hover:to-yellow-500 text-gray-800 hover:text-black py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;