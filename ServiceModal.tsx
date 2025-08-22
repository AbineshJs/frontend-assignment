import React from 'react';
import { Service } from '../types';
import Carousel from './Carousel';
import Reviews from './Reviews';
import Calendar from './Calendar';

interface ServiceModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
  onBookNow: (service: Service) => void;
}

const ServiceModal: React.FC<ServiceModalProps> = ({ service, isOpen, onClose, onBookNow }) => {
  if (!isOpen || !service) return null;

  return (
    <
