import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { Drill } from '../../types';

interface DrillCardProps {
  drill: Drill;
  onEdit: (drill: Drill) => void;
  onDelete: (drill: Drill) => void;
}

export const DrillCard: React.FC<DrillCardProps> = ({ drill, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">{drill.title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(drill)}
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            title="แก้ไข"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(drill)}
            className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            title="ลบ"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-3">{drill.subtitle}</p>
      <p className="text-gray-700 mb-4 line-clamp-3">{drill.description}</p>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700">Focus:</span>
          <span className="text-gray-600">{drill.focus}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700">Sets:</span>
          <span className="text-gray-600">{drill.setRange}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700">Time:</span>
          <span className="text-gray-600">{drill.timeRange}</span>
        </div>
        {drill.videoUrl && (
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700">Video:</span>
            <a 
              href={drill.videoUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-600 hover:underline"
            >
              ดูวิดีโอ
            </a>
          </div>
        )}
      </div>
    </div>
  );
};