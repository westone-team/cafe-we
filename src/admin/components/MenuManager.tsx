import React from 'react';
import { MenuItem } from '../types';

interface MenuManagerProps {
  menuItems: MenuItem[];
  onUpdate: (items: MenuItem[]) => void;
}

const MenuManager: React.FC<MenuManagerProps> = ({ menuItems, onUpdate }) => {
  const handleAddField = () => {
    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: '새 메뉴',
      engName: 'NEW ITEM',
      description: '설명을 입력하세요',
      price: '0.0',
      imageUrl: '',
      category: 'Coffee'
    };
    onUpdate([...menuItems, newItem]);
  };

  const handleDelete = (id: string) => {
    if (confirm('이 메뉴를 삭제하시겠습니까?')) {
      onUpdate(menuItems.filter(item => item.id !== id));
    }
  };

  const handleUpdateItem = (id: string, updates: Partial<MenuItem>) => {
    onUpdate(menuItems.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const handleImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (re) => {
        if (re.target?.result) {
          handleUpdateItem(id, { imageUrl: re.target.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const inputClass = "w-full px-4 py-3 border rounded-lg border-gray-200 focus:ring-1 focus:ring-amber-500 outline-none font-normal text-base text-gray-800 transition-all";
  const textareaClass = "flex-1 w-full px-4 py-3 border rounded-lg border-gray-200 focus:ring-1 focus:ring-amber-500 outline-none font-normal text-base text-gray-700 resize-none leading-relaxed transition-all bg-white overflow-y-auto min-h-[120px]";

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center border-b pb-5 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">전체 메뉴 관리</h2>
          <p className="text-sm text-gray-500 mt-2 font-medium">각 메뉴의 설명을 입력할 때 Enter를 사용하여 줄을 바꿀 수 있습니다.</p>
        </div>
        <button
          onClick={handleAddField}
          className="px-6 py-3 bg-indigo-600 text-white text-base font-bold rounded-lg hover:bg-indigo-700 shadow-sm transition-all active:scale-95"
        >
          + 신규 메뉴 추가
        </button>
      </div>

      <div className="space-y-6">
        {menuItems.map((item, index) => (
          <div key={item.id} className="p-8 border-2 border-gray-50 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative group">
            <div className="absolute -left-4 top-8 w-8 h-8 bg-gray-800 text-white text-xs font-bold flex items-center justify-center rounded-full shadow-md z-10">
              {index + 1}
            </div>

            <div className="md:col-span-3 flex flex-col items-center space-y-4">
              <div className="relative w-full aspect-square bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
                <img
                  src={item.imageUrl || 'https://via.placeholder.com/200?text=No+Image'}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <label
                  htmlFor={`menu-file-${item.id}`}
                  className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity text-white text-xs font-bold"
                >
                  이미지 변경
                </label>
                <input
                  type="file"
                  id={`menu-file-${item.id}`}
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(item.id, e)}
                />
              </div>
            </div>

            <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">메뉴명 (국문)</label>
                  <input
                    type="text"
                    value={item.name}
                    placeholder="예: 아메리카노"
                    onChange={(e) => handleUpdateItem(item.id, { name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">ENGLISH NAME</label>
                  <input
                    type="text"
                    value={item.engName}
                    placeholder="e.g. AMERICANO"
                    onChange={(e) => handleUpdateItem(item.id, { engName: e.target.value })}
                    className={`${inputClass} text-sm text-gray-500 uppercase tracking-normal`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">가격</label>
                  <input
                    type="text"
                    value={item.price}
                    placeholder="예: 4.5"
                    onChange={(e) => handleUpdateItem(item.id, { price: e.target.value })}
                    className={`${inputClass} text-amber-700 font-bold text-lg`}
                  />
                </div>
              </div>

              <div className="flex flex-col h-full">
                <label className="block text-xs font-bold text-gray-400 uppercase mb-2">상세 설명 (줄바꿈 가능)</label>
                <textarea
                  value={item.description}
                  placeholder="메뉴에 대한 설명을 입력하세요..."
                  onChange={(e) => handleUpdateItem(item.id, { description: e.target.value })}
                  className={textareaClass}
                />
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-sm text-gray-400 hover:text-red-500 font-bold transition-colors flex items-center space-x-2 p-2 hover:bg-red-50 rounded-lg"
                  >
                    <span>이 메뉴 삭제</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuManager;
