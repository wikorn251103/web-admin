import React from 'react';
import { WEEK_OPTIONS } from '../../utils/constants';

interface WeekSelectorProps {
  selectedWeek: number;
  onWeekChange: (week: number) => void;
}

export const WeekSelector: React.FC<WeekSelectorProps> = ({ selectedWeek, onWeekChange }) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-xl font-bold text-gray-800">สัปดาห์ที่ {selectedWeek}</h2>
      <div className="flex gap-2">
        {WEEK_OPTIONS.map(week => (
          <button
            key={week}
            onClick={() => onWeekChange(week)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              selectedWeek === week
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Week {week}
          </button>
        ))}
      </div>
    </div>
  );
};