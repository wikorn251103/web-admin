import React from 'react';
import { Edit2, Save, X } from 'lucide-react';
import { TrainingDay } from '../../types';
import { getTypeColor } from '../../utils/helpers';
import { TRAINING_TYPES } from '../../utils/constants';

interface TrainingDayCardProps {
  day: TrainingDay;
  dayIndex: number;
  isEditing: boolean;
  editForm: TrainingDay;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onFormChange: (form: TrainingDay) => void;
}

export const TrainingDayCard: React.FC<TrainingDayCardProps> = ({
  day,
  dayIndex,
  isEditing,
  editForm,
  onEdit,
  onSave,
  onCancel,
  onFormChange
}) => {
  if (isEditing) {
    return (
      <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-purple-600">✏️ แก้ไขวันที่ {dayIndex + 1}</h3>
            <div className="flex gap-2">
              <button
                onClick={onSave}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>บันทึก</span>
              </button>
              <button
                onClick={onCancel}
                className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>ยกเลิก</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">วัน</label>
              <input
                type="text"
                value={editForm.day}
                onChange={(e) => onFormChange({ ...editForm, day: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                placeholder="Monday"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">ประเภท</label>
              <select
                value={editForm.type}
                onChange={(e) => onFormChange({ ...editForm, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              >
                {TRAINING_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">รายละเอียด</label>
            <textarea
              value={editForm.description}
              onChange={(e) => onFormChange({ ...editForm, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              rows={3}
              placeholder="รายละเอียดการซ้อม..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">เป้าหมาย Pace</label>
            <input
              type="text"
              value={editForm.pace}
              onChange={(e) => onFormChange({ ...editForm, pace: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="5:30-6:00 min/km"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="font-bold text-lg text-purple-600">วันที่ {dayIndex + 1}</span>
            <span className="text-gray-600">{day.day}</span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(day.type)}`}>
              {day.type}
            </span>
          </div>
          <p className="text-gray-700 mb-2">{day.description}</p>
          {day.pace !== '-' && (
            <p className="text-sm text-gray-600">⏱️ เป้าหมาย: {day.pace}</p>
          )}
        </div>
        <button
          onClick={onEdit}
          className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          title="แก้ไข"
        >
          <Edit2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};