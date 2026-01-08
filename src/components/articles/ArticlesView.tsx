import React, { useState } from 'react';
import { Plus, FileText, Trash2 } from 'lucide-react';
import { Header } from '../common/Header';
import { ConfirmModal } from '../common/ConfirmModal';
import { ArticleCard } from './ArticleCard';
import { ArticleForm } from './ArticleForm';
import { Article } from '../../types';

interface ArticlesViewProps {
  articles: Article[];
  onBack: () => void;
  onSaveArticle: (article: Omit<Article, 'id'>, isEditing: boolean, articleId?: string) => Promise<void>;
  onDeleteArticle: (articleId: string) => Promise<void>;
  onLogout: () => void;
}

export const ArticlesView: React.FC<ArticlesViewProps> = ({
  articles,
  onBack,
  onSaveArticle,
  onDeleteArticle,
  onLogout
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [formData, setFormData] = useState<Article>({
    id: '',
    title: '',
    description: '',
    imageUrl: ''
  });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState<Article | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    setEditingArticle(null);
    setFormData({
      id: '',
      title: '',
      description: '',
      imageUrl: ''
    });
    setShowForm(true);
  };

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setFormData(article);
    setShowForm(true);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const { id, ...articleData } = formData;
      await onSaveArticle(articleData, !!editingArticle, editingArticle?.id);
      setShowForm(false);
      setEditingArticle(null);
      alert(editingArticle ? 'แก้ไขบทความเรียบร้อย! ✅' : 'เพิ่มบทความเรียบร้อย! ✅');
    } catch (error) {
      console.error('Error saving article:', error);
      alert('เกิดข้อผิดพลาดในการบันทึก');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!articleToDelete) return;

    setLoading(true);
    try {
      await onDeleteArticle(articleToDelete.id);
      setShowDeleteConfirm(false);
      setArticleToDelete(null);
      alert('ลบบทความเรียบร้อย! ✅');
    } catch (error) {
      console.error('Error deleting article:', error);
      alert('เกิดข้อผิดพลาดในการลบ: ' + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="จัดการบทความ"
        subtitle={`${articles.length} บทความทั้งหมด`}
        onBack={onBack}
        onLogout={onLogout}
        showBackButton
        rightContent={
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>เพิ่มบทความ</span>
          </button>
        }
      />

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onEdit={handleEdit}
              onDelete={(article) => {
                setArticleToDelete(article);
                setShowDeleteConfirm(true);
              }}
            />
          ))}
        </div>

        {articles.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>ยังไม่มีบทความในระบบ</p>
          </div>
        )}
      </div>

      <ArticleForm
        isOpen={showForm}
        isEditing={!!editingArticle}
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
          setArticleToDelete(null);
        }}
        onConfirm={handleDelete}
        title="ยืนยันการลบบทความ"
        message={`คุณต้องการลบ <strong>${articleToDelete?.title}</strong> ใช่หรือไม่?`}
        confirmText="ลบบทความ"
        cancelText="ยกเลิก"
        confirmColor="red"
        icon={<Trash2 className="w-8 h-8 text-red-600" />}
        warning="การกระทำนี้ไม่สามารถย้อนกลับได้"
        loading={loading}
      />
    </div>
  );
};