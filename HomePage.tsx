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
  
  c
