import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Header } from '../common/Header';
import { ConfirmModal } from '../common/ConfirmModal';
import { UserRow } from './UserRow';
import { UserProgram } from '../../types';

interface UsersViewProps {
  users: UserProgram[];
  onBack: () => void;
  onViewTraining: (user: UserProgram) => void;
  onDeleteUser: (userId: string) => Promise<void>;
  onLogout: () => void;
}

export const UsersView: React.FC<UsersViewProps> = ({
  users,
  onBack,
  onViewTraining,
  onDeleteUser,
  onLogout
}) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserProgram | null>(null);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!userToDelete) return;

    setLoading(true);
    try {
      await onDeleteUser(userToDelete.userId);
      setShowDeleteConfirm(false);
      setUserToDelete(null);
      alert('ลบข้อมูลผู้ใช้เรียบร้อย! ✅');
    } catch (error) {
      console.error('Error deleting user:', error);
      alert('เกิดข้อผิดพลาดในการลบข้อมูล: ' + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="จัดการนักกีฬา"
        subtitle={`${users.length} นักกีฬาทั้งหมด`}
        onBack={onBack}
        onLogout={onLogout}
        showBackButton
      />

      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">ชื่อ</th>
                  <th className="px-6 py-4 text-left">อีเมล</th>
                  <th className="px-6 py-4 text-left">โปรแกรม</th>
                  <th className="px-6 py-4 text-center">สัปดาห์ปัจจุบัน</th>
                  <th className="px-6 py-4 text-center">สถานะ</th>
                  <th className="px-6 py-4 text-center">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map(user => (
                  <UserRow
                    key={user.userId}
                    user={user}
                    onView={onViewTraining}
                    onDelete={(user) => {
                      setUserToDelete(user);
                      setShowDeleteConfirm(true);
                    }}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setUserToDelete(null);
        }}
        onConfirm={handleDelete}
        title="ยืนยันการลบผู้ใช้"
        message={`คุณต้องการลบ <strong>${userToDelete?.userName}</strong> ออกจากระบบใช่หรือไม่?`}
        confirmText="ลบผู้ใช้"
        cancelText="ยกเลิก"
        confirmColor="red"
        icon={<Trash2 className="w-8 h-8 text-red-600" />}
        warning="การกระทำนี้ไม่สามารถย้อนกลับได้"
        loading={loading}
      />
    </div>
  );
};