import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminView } from '../types';

interface SidebarProps {
  currentView: AdminView;
  setCurrentView: (view: AdminView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const navigate = useNavigate();
  const menuItems: { id: AdminView; label: string; icon: string }[] = [
    { id: 'content', label: '본문 텍스트 수정', icon: '📝' },
    { id: 'images', label: '이미지 관리', icon: '🖼️' },
    { id: 'menu', label: '전체 메뉴 관리', icon: '☕' },
    { id: 'daily', label: '오늘의 메뉴 설정', icon: '🌟' },
    { id: 'settings', label: '사이트 기본 설정', icon: '⚙️' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col sticky top-0 h-screen">
      <div className="p-6 border-b border-gray-100">
        <div className="text-3xl font-black text-amber-800 tracking-tighter leading-none">CAFE WE</div>
        <div className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-2">관리자 페이지</div>
        <div className="text-[13px] text-gray-300 font-medium mt-1 tracking-tight italic">made by westone</div>
      </div>
      <nav className="flex-1 p-4 space-y-1.5">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-md transition-all text-base font-medium ${
              currentView === item.id
                ? 'bg-amber-50 text-amber-800 border-l-4 border-amber-800'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <button
          className="group flex items-center justify-between w-full px-4 py-4 bg-white hover:bg-amber-50 rounded-lg transition-all duration-200 border border-gray-200 hover:border-amber-200 shadow-sm"
          onClick={() => navigate('/')}
        >
          <div className="flex items-center space-x-3">
            <span className="text-xl grayscale group-hover:grayscale-0 transition-all">🌐</span>
            <span className="text-xs font-bold text-gray-500 group-hover:text-amber-900 uppercase tracking-widest">웹사이트 바로가기</span>
          </div>
          <span className="text-gray-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all font-bold text-lg">&rarr;</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
