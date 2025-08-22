import React, { useState } from 'react';
import { mockServices } from '../data/mockServices';
import ServiceCard from '../components/ServiceCard';
import ServiceModal from '../components/ServiceModal';
import { useAppContext } from '../context/AppContext';
import useDebounce from '../hooks/useDebounce';

const HomePage: React.FC = () => {
  const { setSelectedService, setIsModalOpen } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(''); // Filter by category (DJ, Photographer, Caterer)
  const [ratingFilter, setRatingFilter] = useState(0); // Filter by rating
  const [locationFilter, setLocationFilter] = useState(''); // Filter by location
  
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  // Filter services based on search term and other filters
  const filteredServices = mockServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
    const matchesCategory = categoryFilter ? service.category === categoryFilter : true;
    const matchesRating = ratingFilter ? service.rating >= ratingFilter : true;
    const matchesLocation = locationFilter ? service.location.toLowerCase().includes(locationFilter.toLowerCase()) : true;
    
    return matchesSearch && matchesCategory && matchesRating && matchesLocation;
  });

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategoryFilter(e.target.value);
  };

  const handleRatingChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRatingFilter(Number(e.target.value));
  };

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocationFilter(e.target.value);
  };

  const handleServiceClick = (service: any) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <div className="container mx-auto p-4">
      {/* Search Bar */}
      <div className="mb-4 flex flex-col md:flex-row items-center">
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search services..."
          className="p-2 border rounded mb-2 md:mb-0 md:w-1/4"
        />

        {/* Filters */}
        <select
          value={categoryFilter}
          onChange={handleCategoryChange}
          className="p-2 border rounded mb-2 md:ml-4 md:w-1/4"
        >
          <option value="">All Categories</option>
          <option value="DJ">DJ</option>
          <option value="Photographer">Photographer</option>
          <option value="Caterer">Caterer</option>
        </select>

        <select
          value={ratingFilter}
          onChange={handleRatingChange}
          className="p-2 border rounded mb-2 md:ml-4 md:w-1/4"
        >
          <option value={0}>All Ratings</option>
          <option value={4}>4 Stars & Up</option>
          <option value={4.5}>4.5 Stars & Up</option>
        </select>

        <input
          type="text"
          value={locationFilter}
          onChange={handleLocationChange}
          placeholder="Filter by location"
          className="p-2 border rounded mb-2 md:ml-4 md:w-1/4"
        />
      </div>

      {/* Service Listing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredServices.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            onClick={() => handleServiceClick(service)}
          />
        ))}
      </div>

      {/* Service Modal */}
      <ServiceModal />
    </div>
  );
};

export default HomePage;
