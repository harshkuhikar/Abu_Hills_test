import React, { useState, useMemo } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import PropertyCard from '../components/PropertyCard';
import PropertyDetailModal from '../components/PropertyDetailModal';
import Footer from '../components/Footer';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

const Properties: React.FC = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedProperty, setSelectedProperty] = React.useState<any>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Sample properties data (in real app, this would come from API)
  const allProperties = Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    title: `Luxury Property ${i + 1}`,
    price: `$${(Math.random() * 5000000 + 1000000).toLocaleString()}`,
    location: ['Beverly Hills, CA', 'Manhattan, NY', 'Malibu, CA', 'Miami, FL', 'Aspen, CO'][Math.floor(Math.random() * 5)],
    bedrooms: Math.floor(Math.random() * 5) + 2,
    bathrooms: Math.floor(Math.random() * 4) + 2,
    area: `${Math.floor(Math.random() * 3000) + 2000} sq ft`,
    image: `https://images.pexels.com/photos/${1396122 + (i % 10)}/pexels-photo-${1396122 + (i % 10)}.jpeg?auto=compress&cs=tinysrgb&w=800`,
    featured: Math.random() > 0.8,
    category: ['villa', 'penthouse', 'estate', 'condo'][Math.floor(Math.random() * 4)]
  }));

  const handleViewDetails = (property: any) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const filteredProperties = useMemo(() => {
    return allProperties.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          property.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || property.category === selectedCategory;
      const matchesPrice = priceRange === 'all' || 
        (priceRange === 'under-2m' && parseInt(property.price.replace(/[$,]/g, '')) < 2000000) ||
        (priceRange === '2m-5m' && parseInt(property.price.replace(/[$,]/g, '')) >= 2000000 && parseInt(property.price.replace(/[$,]/g, '')) <= 5000000) ||
        (priceRange === 'over-5m' && parseInt(property.price.replace(/[$,]/g, '')) > 5000000);
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchTerm, selectedCategory, priceRange]);

  const parentRef = React.useRef<HTMLDivElement>(null);
  
  const rowVirtualizer = useVirtualizer({
    count: Math.ceil(filteredProperties.length / 3),
    getScrollElement: () => parentRef.current,
    estimateSize: () => 400,
    overscan: 2,
  });

  const categories = [
    { value: 'all', label: 'All Properties' },
    { value: 'villa', label: 'Villas' },
    { value: 'penthouse', label: 'Penthouses' },
    { value: 'estate', label: 'Estates' },
    { value: 'condo', label: 'Condos' }
  ];

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: 'under-2m', label: 'Under $2M' },
    { value: '2m-5m', label: '$2M - $5M' },
    { value: 'over-5m', label: 'Over $5M' }
  ];

  return (
    <div className="min-h-screen pt-24 bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-luxury-dark via-black to-gray-900 text-white py-32 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        </div>
        
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block mb-6">
            <span className="text-luxury-gold font-semibold text-sm uppercase tracking-wider bg-luxury-gold/10 px-4 py-2 rounded-full">Premium Collection</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-serif font-bold mb-8">
            Luxury Properties
          </h1>
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Discover our exclusive collection of premium properties, each carefully selected for their exceptional quality and unique character.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white/95 backdrop-blur-xl shadow-2xl sticky top-24 z-30 border-b border-gray-200/20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <input
                type="text"
                placeholder="Search properties or locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold transition-all duration-300 text-lg"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-3">
              <Filter className="w-6 h-6 text-gray-600" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold bg-white transition-all duration-300 text-lg font-medium"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="flex items-center space-x-3">
              <SlidersHorizontal className="w-6 h-6 text-gray-600" />
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-luxury-gold focus:border-luxury-gold bg-white transition-all duration-300 text-lg font-medium"
              >
                {priceRanges.map(range => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="text-gray-700 font-bold text-lg bg-gray-100 px-6 py-4 rounded-2xl">
              {filteredProperties.length} Properties Found
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid with Virtual Scrolling */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div
            ref={parentRef}
            className="h-[1000px] overflow-auto rounded-3xl"
            style={{
              contain: 'strict',
            }}
          >
            <div
              style={{
                height: `${rowVirtualizer.getTotalSize()}px`,
                width: '100%',
                position: 'relative',
              }}
            >
              {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const startIndex = virtualRow.index * 3;
                const endIndex = Math.min(startIndex + 3, filteredProperties.length);
                const rowProperties = filteredProperties.slice(startIndex, endIndex);

                return (
                  <div
                    key={virtualRow.index}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: `${virtualRow.size}px`,
                      transform: `translateY(${virtualRow.start}px)`,
                    }}
                  >
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 p-6">
                      {rowProperties.map((property) => (
                        <PropertyCard 
                          key={property.id} 
                          {...property} 
                          onViewDetails={() => handleViewDetails(property)}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-luxury-dark via-black to-gray-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        </div>
        
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-serif font-bold mb-8">
            Didn't Find What You're Looking For?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Our team can help you find the perfect property that matches your specific requirements.
          </p>
          <button className="bg-gradient-to-r from-luxury-gold to-yellow-500 hover:from-yellow-500 hover:to-luxury-gold text-black px-12 py-6 rounded-full font-bold text-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            Contact Our Experts
          </button>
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

export default Properties;