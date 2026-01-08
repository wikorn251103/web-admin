import React from 'react';
import { Users, Activity, Calendar, Dumbbell, FileText } from 'lucide-react';
import { Header } from '../common/Header';
import { StatsCard } from './StatsCard';
import { ProgramStats, UserProgram, ViewType } from '../../types';

interface DashboardViewProps {
  stats: ProgramStats;
  users: UserProgram[];
  drillsCount: number;
  articlesCount: number;
  onViewChange: (view: ViewType) => void;
  onViewUserTraining: (user: UserProgram) => void;
  onLogout: () => void;
  onRefresh: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  stats,
  users,
  drillsCount,
  articlesCount,
  onViewChange,
  onViewUserTraining,
  onLogout,
  onRefresh
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Admin Dashboard"
        subtitle="จัดการตารางซ้อมและนักกีฬา"
        onLogout={onLogout}
      />

      <div className="max-w-7xl mx-auto p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard title="ผู้ใช้ทั้งหมด" value={stats.totalUsers} icon={Users} color="purple" />
          <StatsCard title="กำลังใช้งาน" value={stats.activeUsers} icon={Activity} color="green" />
          <StatsCard title="โปรแกรมทั้งหมด" value={stats.totalPrograms} icon={Calendar} color="blue" />
        </div>

        {/* Management Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => onViewChange('users')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow text-left"
          >
            <Users className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">จัดการนักกีฬา</h3>
            <p className="text-gray-600">ดูและแก้ไขข้อมูลนักกีฬาทั้งหมด</p>
          </button>

          <button
            onClick={() => onViewChange('articles')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow text-left"
          >
            <FileText className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">จัดการบทความ</h3>
            <p className="text-gray-600">เพิ่ม แก้ไข และลบบทความต่างๆ</p>
          </button>

          <button
            onClick={() => onViewChange('drills')}
            className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow text-left"
          >
            <Dumbbell className="w-12 h-12 text-orange-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">จัดการ Drills</h3>
            <p className="text-gray-600">เพิ่ม แก้ไข และลบท่าซ้อมต่างๆ</p>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <button
            onClick={onRefresh}
            className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow text-left text-white"
          >
            <Activity className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold mb-2">รีเฟรชข้อมูล</h3>
            <p className="opacity-90">โหลดข้อมูลล่าสุดจาก Firebase</p>
          </button>

          <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl shadow-lg p-8 text-white">
            <Dumbbell className="w-12 h-12 mb-4" />
            <h3 className="text-xl font-bold mb-2">Drills ทั้งหมด</h3>
            <p className="text-3xl font-bold">{drillsCount} ท่า</p>
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">นักกีฬาล่าสุด</h2>
          {users.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Users className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p>ยังไม่มีนักกีฬาในระบบ</p>
            </div>
          ) : (
            <div className="space-y-3">
              {users.slice(0, 5).map(user => (
                <div key={user.userId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{user.userName}</h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">โปรแกรม</p>
                      <p className="font-semibold text-purple-600">{user.programId || 'ไม่มี'}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">สัปดาห์</p>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-8 h-8 bg-purple-100 text-purple-800 rounded-full font-bold">
                          {user.currentWeek}
                        </span>
                        <span className="text-xs text-gray-500">/ 4</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onViewUserTraining(user)}
                      className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      <Activity className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};