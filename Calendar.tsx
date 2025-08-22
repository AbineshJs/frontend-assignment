import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface CalendarProps {
  availableDates: string[]; // e.g. ["2025-08-25", "2025-09-01"]
  onDateSelect?: (date: Date) => void;
  selectedDate?: Date | null;
  showInline?: boolean;
}

const Calendar: React.FC<CalendarProps>
