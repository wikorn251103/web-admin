import React from 'react';
import { X } from 'lucide-react';
import { Drill } from '../../types';

interface DrillFormProps {
  isOpen: boolean;
  isEditing: boolean;
  formData: Drill;
  loading: boolean;
  onClose: () => void;
  onSave: () => void;
  onChange: (data: Drill) => void;
}

export const DrillForm: React.FC<DrillFormProps> = ({
  isOpen,
  isEditing,
  formData,
  loading,
  onClose,
  onSave,
  onChange
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl p-6 max-w-2xl w-full my-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">
            {isEditing ? '✏️ แก้ไข Drill' : '➕ เพิ่ม Drill ใหม่'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อ Drill *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => onChange({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="เช่น B-Skip"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">คำบรรยายย่อย *</label>
            <input
              type="text"
              value={formData.subtitle}
              onChange={(e) => onChange({ ...formData, subtitle: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="เช่น พัฒนาการยกเข่า และความสามารถในการ..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">รายละเอียด *</label>
            <textarea
              value={formData.description}
              onChange={(e) => onChange({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              rows={4}
              placeholder="อธิบายรายละเอียดของ Drill..."
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Focus *</label>
              <input
                type="text"
                value={formData.focus}
                onChange={(e) => onChange({ ...formData, focus: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                placeholder="เช่น ยกเข่า → เหยียดขา → สังกับพื้น"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sets/Range *</label>
              <input
                type="text"
                value={formData.setRange}
                onChange={(e) => onChange({ ...formData, setRange: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                placeholder="เช่น 3-5 เซ็ต"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Range *</label>
              <input
                type="text"
                value={formData.timeRange}
                onChange={(e) => onChange({ ...formData, timeRange: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                placeholder="เช่น 20-30 วินาที"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Video URL</label>
              <input
                type="text"
                value={formData.videoUrl}
                onChange={(e) => onChange({ ...formData, videoUrl: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
                placeholder="https://..."
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Step/วิธีทำ *</label>
            <textarea
              value={formData.step}
              onChange={(e) => onChange({ ...formData, step: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              rows={3}
              placeholder="ขั้นตอนการทำ Drill..."
            />
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
          >
            ยกเลิก
          </button>
          <button
            onClick={onSave}
            disabled={loading || !formData.title || !formData.description}
            className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'กำลังบันทึก...' : isEditing ? 'บันทึกการแก้ไข' : 'เพิ่ม Drill'}
          </button>
        </div>
      </div>
    </div>
  );
};