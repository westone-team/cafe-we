import React from 'react';
import { SectionContent } from '../types';

interface TextManagerProps {
  sections: SectionContent[];
  onUpdate: (updated: SectionContent) => void;
}

const TextManager: React.FC<TextManagerProps> = ({ sections, onUpdate }) => {
  const labelClass = "block text-xs font-bold text-gray-400 uppercase mb-2 tracking-wider";
  const inputClass = "w-full px-4 py-3 border rounded-lg border-gray-200 focus:ring-1 focus:ring-gray-400 outline-none font-normal text-base text-gray-700 transition-all bg-white";
  const textareaClass = "w-full px-4 py-3 border rounded-lg border-gray-200 focus:ring-1 focus:ring-gray-400 outline-none font-normal text-base text-gray-700 resize-none leading-relaxed transition-all bg-white overflow-y-auto max-h-[200px]";

  const renderFields = (section: SectionContent) => {
    if (section.id === 'space') {
      return (
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div className="col-span-2">
            <label className={labelClass}>공간소개 제목 (줄바꿈 가능)</label>
            <textarea
              rows={2}
              value={section.title}
              onChange={(e) => onUpdate({ ...section, title: e.target.value })}
              className={textareaClass}
            />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>부제목 (줄바꿈 가능)</label>
            <textarea
              rows={2}
              value={section.subtitle || ''}
              onChange={(e) => onUpdate({ ...section, subtitle: e.target.value })}
              className={textareaClass}
            />
          </div>

          <div className="col-span-1">
            <label className={labelClass}>섹션 1 제목</label>
            <input
              type="text"
              value={section.section1Title || ''}
              onChange={(e) => onUpdate({ ...section, section1Title: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>표어 (SLOGAN)</label>
            <input
              type="text"
              value={section.slogan || ''}
              onChange={(e) => onUpdate({ ...section, slogan: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="col-span-2">
            <label className={labelClass}>섹션 1 본문 (줄바꿈 가능)</label>
            <textarea
              rows={3}
              value={section.section1Body || ''}
              onChange={(e) => onUpdate({ ...section, section1Body: e.target.value })}
              className={textareaClass}
            />
          </div>

          <div className="col-span-2">
            <label className={labelClass}>섹션 2 제목</label>
            <input
              type="text"
              value={section.section2Title || ''}
              onChange={(e) => onUpdate({ ...section, section2Title: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>섹션 2 본문 (줄바꿈 가능)</label>
            <textarea
              rows={3}
              value={section.section2Body || ''}
              onChange={(e) => onUpdate({ ...section, section2Body: e.target.value })}
              className={textareaClass}
            />
          </div>

          <div className="col-span-1">
            <label className={labelClass}>마무리 멘트 (줄바꿈 가능)</label>
            <textarea
              rows={2}
              value={section.closing || ''}
              onChange={(e) => onUpdate({ ...section, closing: e.target.value })}
              className={textareaClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>링크 텍스트</label>
            <input
              type="text"
              value={section.linkText || ''}
              onChange={(e) => onUpdate({ ...section, linkText: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
      );
    }

    if (section.id === 'nature') {
      return (
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div className="col-span-2">
            <label className={labelClass}>제목</label>
            <input
              type="text"
              value={section.title}
              onChange={(e) => onUpdate({ ...section, title: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>본문 (줄바꿈 가능)</label>
            <textarea
              rows={4}
              value={section.description || ''}
              onChange={(e) => onUpdate({ ...section, description: e.target.value })}
              className={textareaClass}
            />
          </div>
          <div className="col-span-2">
            <label className={labelClass}>이미지 텍스트</label>
            <input
              type="text"
              value={section.imageText || ''}
              onChange={(e) => onUpdate({ ...section, imageText: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>통계 1 수치</label>
            <input
              type="text"
              value={section.stat1Value || ''}
              onChange={(e) => onUpdate({ ...section, stat1Value: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>통계 1 이름</label>
            <input
              type="text"
              value={section.stat1Label || ''}
              onChange={(e) => onUpdate({ ...section, stat1Label: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>통계 2 수치</label>
            <input
              type="text"
              value={section.stat2Value || ''}
              onChange={(e) => onUpdate({ ...section, stat2Value: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>통계 2 이름</label>
            <input
              type="text"
              value={section.stat2Label || ''}
              onChange={(e) => onUpdate({ ...section, stat2Label: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
      );
    }

    if (section.id === 'daily_menu_section') {
      return (
        <div className="md:col-span-3 space-y-6">
          <div>
            <label className={labelClass}>제목</label>
            <input
              type="text"
              value={section.title}
              onChange={(e) => onUpdate({ ...section, title: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>본문 (줄바꿈 가능)</label>
            <textarea
              rows={2}
              value={section.description || ''}
              onChange={(e) => onUpdate({ ...section, description: e.target.value })}
              className={textareaClass}
            />
          </div>
          <div>
            <label className={labelClass}>버튼 텍스트</label>
            <input
              type="text"
              value={section.buttonText || ''}
              onChange={(e) => onUpdate({ ...section, buttonText: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
      );
    }

    if (section.id === 'visit_info') {
      return (
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          <div className="col-span-1">
            <label className={labelClass}>제목</label>
            <input
              type="text"
              value={section.title}
              onChange={(e) => onUpdate({ ...section, title: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>부제목</label>
            <input
              type="text"
              value={section.subtitle || ''}
              onChange={(e) => onUpdate({ ...section, subtitle: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>주소</label>
            <textarea
              rows={1}
              value={section.infoAddress || ''}
              onChange={(e) => onUpdate({ ...section, infoAddress: e.target.value })}
              className={textareaClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>상세주소</label>
            <textarea
              rows={1}
              value={section.infoDetailAddress || ''}
              onChange={(e) => onUpdate({ ...section, infoDetailAddress: e.target.value })}
              className={textareaClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>오픈 (줄바꿈 가능)</label>
            <textarea
              rows={2}
              value={section.infoOpen || ''}
              onChange={(e) => onUpdate({ ...section, infoOpen: e.target.value })}
              className={textareaClass}
            />
          </div>
          <div className="col-span-1">
            <label className={labelClass}>연락처</label>
            <textarea
              rows={1}
              value={section.infoContact || ''}
              onChange={(e) => onUpdate({ ...section, infoContact: e.target.value })}
              className={textareaClass}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="md:col-span-3 space-y-6">
        <div>
          <label className={labelClass}>제목 (TITLE)</label>
          <input
            type="text"
            value={section.title}
            onChange={(e) => onUpdate({ ...section, title: e.target.value })}
            className={inputClass}
          />
        </div>

        {section.subtitle !== undefined && (
          <div>
            <label className={labelClass}>부제목 (SUBTITLE)</label>
            <textarea
              rows={1}
              value={section.subtitle}
              onChange={(e) => onUpdate({ ...section, subtitle: e.target.value })}
              className={textareaClass}
            />
          </div>
        )}

        {section.id !== 'hero' && section.description !== undefined && (
          <div>
            <label className={labelClass}>설명 (DESCRIPTION - 줄바꿈 가능)</label>
            <textarea
              rows={4}
              value={section.description}
              onChange={(e) => onUpdate({ ...section, description: e.target.value })}
              className={textareaClass}
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-10">
      <div className="border-b pb-5 mb-4">
        <h2 className="text-2xl font-bold text-gray-800">본문 텍스트 수정</h2>
        <p className="text-sm text-gray-400 mt-1.5 font-medium">입력창에서 Enter를 눌러 줄바꿈을 하면 실제 사이트에도 반영됩니다.</p>
      </div>

      {sections.map((section) => (
        <div key={section.id} className="grid grid-cols-1 md:grid-cols-4 gap-10 p-10 border border-gray-100 rounded-2xl bg-white shadow-sm transition-all duration-200">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3.5">
              <div className="w-1.5 h-6 bg-amber-600 rounded-full"></div>
              <h3 className="text-lg font-bold text-gray-700">
                {section.label}
              </h3>
            </div>
          </div>
          {renderFields(section)}
        </div>
      ))}
    </div>
  );
};

export default TextManager;
