import React, { useState } from 'react';

interface StepTwoProps {
  guestCount: number;
  requirements: string;
  onGuestCountChange: (count: number) => void;
  onRequirementsChange: (reqs: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const StepTwo: React.FC<StepTwoProps> = ({
  guestCount,
  requirements,
  onGuestCountChange,
  onRequirementsChange,
  onNext,
  onBack,
}) => {
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    if (guestCount <= 0) {
      setError('Please enter a valid guest count.');
      return;
    }

    setError(null);
    onNext();
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Step 2: Guest Details</h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Guest Count</label>
        <input
          type="number"
          min={1}
          value={guestCount}
          onChange={(e) => onGuestCountChange(Number(e.target.value))}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Special Requirements (optional)</label>
        <textarea
          rows={4}
          value={requirements}
          onChange={(e) => onRequirementsChange(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2"
        />
      </div>

      {error && <p className="text-red-500 mb-3">{error}</p>}

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Back
        </button>

        <button
          onClick={handleNext}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StepTwo;
