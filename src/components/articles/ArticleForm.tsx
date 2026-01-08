import React from 'react';
import { X } from 'lucide-react';
import { Article } from '../../types';

interface ArticleFormProps {
  isOpen: boolean;
  isEditing: boolean;
  formData: Article;
  loading: boolean;
  onClose: () => void;
  onSave: () => void;
  onChange: (data: Article) => void;
}

export const ArticleForm: React.FC<ArticleFormProps> = ({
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
            {isEditing ? '✏️ แก้ไขบทความ' : '➕ เพิ่มบทความใหม่'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อบทความ *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => onChange({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="เช่น หลักการพื้นฐานของการวิ่ง"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">รายละเอียด *</label>
            <textarea
              value={formData.description}
              onChange={(e) => onChange({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              rows={6}
              placeholder="เขียนรายละเอียดบทความ..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">URL รูปภาพ *</label>
            <input
              type="text"
              value={formData.imageUrl}
              onChange={(e) => onChange({ ...formData, imageUrl: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="https://example.com/image.jpg"
              required
            />
            {formData.imageUrl && (
              <div className="mt-3">
                <p className="text-sm text-gray-600 mb-2">ตัวอย่างรูปภาพ:</p>
                <img 
                  src={formData.imageUrl} 
                  alt="Preview" 
                  className="w-full h-48 object-cover rounded-lg border border-gray-300"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x200?text=Invalid+URL';
                  }}
                />
              </div>
            )}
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
            disabled={loading || !formData.title || !formData.description || !formData.imageUrl}
            className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'กำลังบันทึก...' : isEditing ? 'บันทึกการแก้ไข' : 'เพิ่มบทความ'}
          </button>
        </div>
      </div>
    </div>
  );
};