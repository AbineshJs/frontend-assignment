import React from 'react';

interface SummaryProps {
  selectedDate: Date | null;
  guestCount: number;
  requirements: string;
  name: string;
  email: string;
  phone: string;
  onBack: () => void;
  onConfirm: () => void;
}

const Summary: React.FC<SummaryProps> = ({
  selectedDate,
  guestCount,
  requirements,
  name,
  email,
  phone,
  onBack,
  onConfirm,
}) => {
  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'N/A';

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Booking Summary</h2>

      <div className="bg-gray-50 border p-4 rounded space-y-3">
        <div>
          <strong>Date:</strong> {formattedDate}
        </div>
        <div>
          <strong>Guest Count:</strong> {guestCount}
        </div>
        <div>
          <strong>Special Requirements:</strong> {requirements || 'None'}
        </div>
        <hr />
        <div>
          <strong>Name:</strong> {name}
        </div>
        <div>
          <strong>Email:</strong> {email}
        </div>
        <div>
          <strong>Phone:</strong> {phone}
        </div>
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Back
        </button>
        <button
          onClick={onConfirm}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default Summary;

