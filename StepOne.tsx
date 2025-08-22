import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface StepOneProps {
  selectedDate: Date | null;
  onDateChange: (date: Date) => void;
  availableDates: string[]; // e.g. ["2025-08-25", "2025-09-01"]
  onNext: () => void;
}

const StepOne: React.FC<StepOneProps> = ({
  selectedDate,
  onDateChange,
  availableDates,
  onNext,
}) => {
  const [error, setError] = useState<string | null>(null);

  // Convert availableDates to Date objects
  const availableDateObjects = availableDates.map(dateStr => new Date(dateStr));

  // Allow only dates in availableDates
  const isDateAvailable = (date: Date) => {
    return availableDateObjects.some(available =>
      available.toDateString() === date.toDateString()
    );
  };

  const handleNext = () => {
    if (!selectedDate) {
      setError('Please select a date.');
      return;
    }

    if (!isDateAvailable(selectedDate)) {
      setError('This date is not available. Please choose a different one.');
      return;
    }

    setError(null);
    onNext();
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Step 1: Choose a Date</h2>

      <DatePicker
        selected={selectedDate}
        onChange={(date: Date) => onDateChange(date)}
        inline
        minDate={new Date()}
        filterDate={isDateAvailable}
      />

      {error && <p className="text-red-500 mt-2">{error}</p>}

      <button
        onClick={handleNext}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Next
      </button>
    </div>
  );
};

export default StepOne;
