import React, { useState } from 'react';
import { useSiteData } from '@/src/context/SiteDataContext';
import { AdminView } from './types';
import Sidebar from './components/Sidebar';
import TextManager from './components/TextManager';
import ImageManager from './components/ImageManager';
import MenuManager from './components/MenuManager';
import DailyMenuManager from './components/DailyMenuManager';
import SettingsManager from './components/SettingsManager';

const AdminApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<AdminView>('content');
  const { sections, menuItems, dailyMenuIds, settings, updateSection, updateMenuItems, updateDailyMenuIds, updateSettings } = useSiteData();

  const renderContent = () => {
    switch (currentView) {
      case 'content':
        return <TextManager sections={sections} onUpdate={updateSection} />;
      case 'images':
        return <ImageManager sections={sections} onUpdate={updateSection} />;
      case 'menu':
        return <MenuManager menuItems={menuItems} onUpdate={updateMenuItems} />;
      case 'daily':
        return (
          <DailyMenuManager
            menuItems={menuItems}
            dailyMenuIds={dailyMenuIds}
            onUpdate={updateDailyMenuIds}
          />
        );
      case 'settings':
        return <SettingsManager settings={settings} onUpdate={updateSettings} />;
      default:
        return <div>페이지를 찾을 수 없습니다.</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900" style={{ fontFamily: "'Inter', 'Noto Sans KR', sans-serif" }}>
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 p-10 max-w-6xl mx-auto w-full">
        <header className="mb-10 border-b border-gray-200 pb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">CAFE WE 관리자</h1>
            <p className="text-base text-gray-500 mt-1">웹사이트의 내용을 간편하게 수정하세요.</p>
          </div>
          <button
            onClick={() => alert('변경사항이 실시간으로 반영됩니다.')}
            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-md hover:bg-indigo-700 transition-all shadow-sm active:scale-95"
          >
            전체 저장하기
          </button>
        </header>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminApp;
