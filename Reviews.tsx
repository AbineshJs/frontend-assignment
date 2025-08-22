import React, { useState } from 'react';

export interface Review {
  id: number;
  name: string;
  rating: number; // 1–5
  comment: string;
  date: string; // e.g. '2025-08-15'
}

interface ReviewsProps {
  reviews: Review[];
  perPage?: number;
}

const Reviews: React.FC<ReviewsProps> = ({ reviews, perPage = 3 }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(reviews.length / perPage);
  const start = (currentPage - 1) * perPage;
  const currentReviews = reviews.slice(start, start + perPage);

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const renderStars = (count: number) =>
    '★★★★★☆☆☆☆☆'.slice(5 - count, 10 - count);

  return (
    <div className="w-full max-w-2xl mx-auto mt-6">
      <h3 className="text-xl font-semibold mb-4">Reviews</h3>

      {currentReviews.length === 0 ? (
        <p className="text-gray-500">No reviews available.</p>
      ) : (
        currentReviews.map((review) => (
          <div key={review.id} className="mb-4 border-b pb-4">
            <div className="flex justify-between items-center mb-1">
              <span className="font-semibold">{review.
