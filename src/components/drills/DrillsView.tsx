import React, { useState } from 'react';
import { Plus, Dumbbell, Trash2 } from 'lucide-react';
import { Header } from '../common/Header';
import { ConfirmModal } from '../common/ConfirmModal';
import { DrillCard } from './DrillCard';
import { DrillForm } from './DrillForm';
import { Drill } from '../../types';

interface DrillsViewProps {
  drills: Drill[];
  onBack: () => void;
  onSaveDrill: (
    drill: Omit<Drill, 'id'>,
    isEditing: boolean,
    drillId?: string
  ) => Promise<void>;
  onDeleteDrill: (drillId: string) => Promise<void>;
  onLogout: () => void;
}

export const DrillsView: React.FC<DrillsViewProps> = ({
  drills,
  onBack,
  onSaveDrill,
  onDeleteDrill,
  onLogout
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingDrill, setEditingDrill] = useState<Drill | null>(null);
  const [formData, setFormData] = useState<Drill>({
    id: '',
    title: '',
    description: '',
    focus: '',
    setRange: '',
    step: '',
    subtitle: '',
    timeRange: '',
    videoUrl: ''
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [drillToDelete, setDrillToDelete] = useState<Drill | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    setEditingDrill(null);
    setFormData({
      id: '',
      title: '',
      description: '',
      focus: '',
      setRange: '',
      step: '',
      subtitle: '',
      timeRange: '',
      videoUrl: ''
    });
    setShowForm(true);
  };

  const handleEdit = (drill: Drill) => {
    setEditingDrill(drill);
    setFormData(drill);
    setShowForm(true);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const { id, ...drillData } = formData;
      await onSaveDrill(drillData, !!editingDrill, editingDrill?.id);
      setShowForm(false);
      setEditingDrill(null);
      alert(editingDrill ? 'แก้ไข Drill เรียบร้อย! ✅' : 'เพิ่ม Drill เรียบร้อย! ✅');
    } catch (error) {
      console.error('Error saving drill:', error);
      alert('เกิดข้อผิดพลาดในการบันทึก');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!drillToDelete) return;

    setLoading(true);
    try {
      await onDeleteDrill(drillToDelete.id);
      setShowDeleteConfirm(false);
      setDrillToDelete(null);
      alert('ลบ Drill เรียบร้อย! ✅');
    } catch (error) {
      console.error('Error deleting drill:', error);
      alert('เกิดข้อผิดพลาดในการลบ: ' + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="จัดการ Drills"
        subtitle={`${drills.length} ท่าซ้อมทั้งหมด`}
        onBack={onBack}
        onLogout={onLogout}
        showBackButton
        rightContent={
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>เพิ่ม Drill</span>
          </button>
        }
      />

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drills.map((drill) => (
            <DrillCard
              key={drill.id}
              drill={drill}
              onEdit={handleEdit}
              onDelete={(drill) => {
                setDrillToDelete(drill);
                setShowDeleteConfirm(true);
              }}
            />
          ))}
        </div>

        {drills.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Dumbbell className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>ยังไม่มี Drills ในระบบ</p>
          </div>
        )}
      </div>

      <DrillForm
        isOpen={showForm}
        isEditing={!!editingDrill}
        formData={formData}
        loading={loading}
        onClose={() => setShowForm(false)}
        onSave={handleSave}
        onChange={setFormData}
      />

      <ConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setDrillToDelete(null);
        }}
        onConfirm={handleDelete}
        title="ยืนยันการลบ Drill"
        message={`คุณต้องการลบ <strong>${drillToDelete?.title}</strong> ใช่หรือไม่?`}
        confirmText="ลบ Drill"
        cancelText="ยกเลิก"
        confirmColor="red"
        icon={<Trash2 className="w-8 h-8 text-red-600" />}
        warning="การกระทำนี้ไม่สามารถย้อนกลับได้"
        loading={loading}
      />
    </div>
  );
};

export {};
