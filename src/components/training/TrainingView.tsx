import React, { useState, useEffect } from 'react';
import { XCircle } from 'lucide-react';
import { Header } from '../common/Header';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ConfirmModal } from '../common/ConfirmModal';
import { WeekSelector } from './WeekSelector';
import { TrainingDayCard } from './TrainingDayCard';
import { UserProgram, TrainingDay } from '../../types';

interface TrainingViewProps {
  user: UserProgram;
  selectedWeek: number;
  trainingDays: TrainingDay[];
  loading: boolean;
  onBack: () => void;
  onWeekChange: (week: number) => void;
  onSaveDay: (dayIndex: number, dayData: TrainingDay) => Promise<void>;
  onCancelProgram: () => Promise<void>;
  onLogout: () => void;
}

export const TrainingView: React.FC<TrainingViewProps> = ({
  user,
  selectedWeek,
  trainingDays,
  loading,
  onBack,
  onWeekChange,
  onSaveDay,
  onCancelProgram,
  onLogout
}) => {
  const [editingDay, setEditingDay] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<TrainingDay>({ day: '', description: '', pace: '', type: '' });
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleEdit = (index: number) => {
    setEditingDay(index);
    setEditForm(trainingDays[index]);
  };

  const handleSave = async () => {
    if (editingDay === null) return;

    setSaving(true);
    try {
      await onSaveDay(editingDay, editForm);
      setEditingDay(null);
      alert('บันทึกการแก้ไขเรียบร้อย! ✅');
    } catch (error) {
      console.error('Error saving day:', error);
      alert('เกิดข้อผิดพลาดในการบันทึก');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingDay(null);
    setEditForm({ day: '', description: '', pace: '', type: '' });
  };

  const handleCancelProgram = async () => {
    setSaving(true);
    try {
      await onCancelProgram();
      setShowCancelConfirm(false);
      alert('ยกเลิกตารางซ้อมเรียบร้อย! ✅');
    } catch (error) {
      console.error('Error canceling program:', error);
      alert('เกิดข้อผิดพลาดในการยกเลิกตารางซ้อม');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title={user.userName}
        subtitle={`${user.email} • ${user.programId || 'ไม่มีโปรแกรม'}`}
        onBack={onBack}
        onLogout={onLogout}
        showBackButton
        rightContent={
          <button
            onClick={() => setShowCancelConfirm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors shadow-sm"
          >
            <XCircle className="w-4 h-4" />
            <span>ยกเลิกตารางซ้อม</span>
          </button>
        }
      />

      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <WeekSelector selectedWeek={selectedWeek} onWeekChange={onWeekChange} />

          {loading ? (
            <LoadingSpinner message="กำลังโหลด..." />
          ) : (
            <div className="space-y-4">
              {trainingDays.map((day, index) => (
                <TrainingDayCard
                  key={index}
                  day={day}
                  dayIndex={index}
                  isEditing={editingDay === index}
                  editForm={editForm}
                  onEdit={() => handleEdit(index)}
                  onSave={handleSave}
                  onCancel={handleCancel}
                  onFormChange={setEditForm}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={showCancelConfirm}
        onClose={() => setShowCancelConfirm(false)}
        onConfirm={handleCancelProgram}
        title="ยืนยันการยกเลิกตารางซ้อม"
        message={`คุณต้องการยกเลิกตารางซ้อมของ <strong>${user.userName}</strong> ใช่หรือไม่?`}
        confirmText="ยืนยัน"
        cancelText="ยกเลิก"
        confirmColor="orange"
        icon={<XCircle className="w-8 h-8 text-orange-600" />}
        warning="ข้อมูลตารางซ้อมทั้งหมดจะถูกลบออก"
        loading={saving}
      />
    </div>
  );
};