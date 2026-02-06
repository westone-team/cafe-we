import React from 'react';
import { MenuItem } from '../types';

interface DailyMenuManagerProps {
  menuItems: MenuItem[];
  dailyMenuIds: string[];
  onUpdate: (ids: string[]) => void;
}

const DailyMenuManager: React.FC<DailyMenuManagerProps> = ({ menuItems, dailyMenuIds, onUpdate }) => {
  const handleSelect = (index: number, id: string) => {
    const newIds = [...dailyMenuIds];
    newIds[index] = id;
    onUpdate(newIds);
  };

  return (
    <div className="space-y-10">
      <div className="border-b pb-4 mb-8">
        <h2 className="text-2xl font-bold text-gray-800">오늘의 메뉴 (Daily Menu) 설정</h2>
        <p className="text-base text-gray-500 mt-2 font-medium">메인 페이지 하단 'Daily Menu' 섹션에 노출될 3가지 메뉴를 선정합니다.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[0, 1, 2].map((pos) => {
          const selectedItem = menuItems.find(m => m.id === dailyMenuIds[pos]);
          return (
            <div key={pos} className="p-8 border border-amber-100 rounded-2xl bg-amber-50/20 flex flex-col items-center">
              <span className="text-xs font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded-full mb-6 uppercase tracking-widest">POSITION {pos + 1}</span>

              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-xl mb-8 bg-gray-100">
                <img
                  src={selectedItem?.imageUrl || 'https://via.placeholder.com/200?text=No+Image'}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">메뉴 선택</label>
                <select
                  value={dailyMenuIds[pos] || ''}
                  onChange={(e) => handleSelect(pos, e.target.value)}
                  className="w-full p-4 bg-white border border-gray-200 rounded-xl text-base font-medium focus:ring-2 focus:ring-amber-500 outline-none shadow-sm cursor-pointer transition-all"
                >
                  {menuItems.map(item => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </select>
              </div>

              {selectedItem && (
                <div className="mt-6 text-center">
                  <div className="text-xl font-bold text-amber-900">{selectedItem.name}</div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest mt-1 font-bold">{selectedItem.engName}</div>
                  <div className="mt-2 text-lg font-black text-amber-600 tracking-tight">{selectedItem.price}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyMenuManager;
