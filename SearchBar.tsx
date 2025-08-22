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
              <span className="font-semibold">{review.name}</span>
              <span className="text-sm text-gray-400">{review.date}</span>
            </div>
            <div className="text-yellow-500 text-sm mb-1" aria-label={`Rating: ${review.rating}`}>
              {renderStars(review.rating)}
            </div>
            <p className="text-gray-700">{review.comment}</p>
          </div>
        ))
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Reviews;
