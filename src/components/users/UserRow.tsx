import React from 'react';
import { Eye, Trash2 } from 'lucide-react';
import { UserProgram } from '../../types';

interface UserRowProps {
  user: UserProgram;
  onView: (user: UserProgram) => void;
  onDelete: (user: UserProgram) => void;
}

export const UserRow: React.FC<UserRowProps> = ({ user, onView, onDelete }) => {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 font-semibold text-gray-800">{user.userName}</td>
      <td className="px-6 py-4 text-gray-600">{user.email}</td>
      <td className="px-6 py-4">
        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
          {user.programId || 'ไม่มี'}
        </span>
      </td>
      <td className="px-6 py-4 text-center">
        <span className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-800 rounded-full font-bold text-lg">
          {user.currentWeek}
        </span>
        <span className="block text-xs text-gray-500 mt-1">/ 4 สัปดาห์</span>
      </td>
      <td className="px-6 py-4 text-center">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          user.isActive 
            ? 'bg-green-100 text-green-800' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          {user.isActive ? '🏃 ใช้งาน' : '⏸️ หยุด'}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => onView(user)}
            className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            title="ดูตารางซ้อม"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(user)}
            className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            title="ลบผู้ใช้"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </td>
    </tr>
  );
};