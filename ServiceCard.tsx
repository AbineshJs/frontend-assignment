import React from 'react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onClick: (service: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onClick }) => {
  return (
    <div
      className="bg-white shadow rounded overflow-hidden cursor-pointer hover:shadow-lg transition"
      onClick={() => onClick(service)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(service)}
    >
      <img
        src={service.images[0]}
        alt={service.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 space-y-1">
        <
