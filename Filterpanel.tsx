import React, { useState, useEffect } from 'react';

interface FilterPanelProps {
  categories: string[];         // e.g. ["DJ", "Photographer", "Caterer"]
  locations: string[];          // e.g. ["New York", "Los Angeles", "Chicago"]
  onFilterChange: (filters: Filters) => void;
}

export interface Filters {
  minPrice: number;
  maxPrice: number;
  rating: number;
  category: string;
  location: string;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ categories, locations, onFilterChange }) => {
  const [filters, setFilters] = useState<Filters>({
    minPrice: 0,
    maxPrice: 1000,
    rating: 0,
    category: '',
    location: '',
  });

  // Notify parent whenever filters change
  useEffect(() => {
    onFilterChange(filters);
  }, [filters]);

  return (
    <div className="w-full bg-white p-4 shadow rounded-md space-y-4">
      {/* Price Range */}
      <div
