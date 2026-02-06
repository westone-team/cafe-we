import React from 'react';
import { SiteSettings } from '../types';

interface SettingsManagerProps {
  settings: SiteSettings;
  onUpdate: (updated: SiteSettings) => void;
}

const SettingsManager: React.FC<SettingsManagerProps> = ({ settings, onUpdate }) => {
  const fields: { key: keyof SiteSettings; label: string; placeholder: string; isTextarea?: boolean }[] = [
    { key: 'instagramUrl', label: '인스타그램 URL', placeholder: 'https://instagram.com/...' },
    { key: 'naverBlogUrl', label: '네이버 블로그 URL', placeholder: 'https://blog.naver.com/...' },
    { key: 'address', label: '카페 주소', placeholder: '주소를 입력하세요...', isTextarea: true },
  ];

  const inputClass = "w-full px-5 py-3 border rounded-xl border-gray-300 focus:ring-1 focus:ring-amber-500 outline-none text-base font-normal text-gray-700 bg-white transition-all";
  const textareaClass = "w-full px-5 py-3 border rounded-xl border-gray-300 focus:ring-1 focus:ring-amber-500 outline-none text-base font-normal text-gray-700 bg-white overflow-y-auto max-h-[160px] resize-none leading-relaxed transition-all";

  return (
    <div className="max-w-3xl">
      <div className="border-b pb-5 mb-10">
        <h2 className="text-2xl font-bold text-gray-800">사이트 기본 설정</h2>
        <p className="text-base text-gray-500 mt-2 font-medium">소셜 미디어 링크와 카페의 기본 주소를 관리합니다.</p>
      </div>

      <div className="space-y-8">
        {fields.map((field) => (
          <div key={field.key} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <label className="text-sm font-black text-gray-400 uppercase pt-3 tracking-wider">{field.label}</label>
            <div className="md:col-span-2">
              {field.isTextarea ? (
                <textarea
                  value={settings[field.key]}
                  onChange={(e) => onUpdate({ ...settings, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  rows={3}
                  className={textareaClass}
                />
              ) : (
                <input
                  type="text"
                  value={settings[field.key]}
                  onChange={(e) => onUpdate({ ...settings, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingsManager;
