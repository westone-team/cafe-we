import React from 'react';
import { SectionContent } from '../types';

interface ImageManagerProps {
  sections: SectionContent[];
  onUpdate: (updated: SectionContent) => void;
}

const ImageManager: React.FC<ImageManagerProps> = ({ sections, onUpdate }) => {
  const handleFileChange = (section: SectionContent, index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (re) => {
        if (re.target?.result) {
          const newImages = [...section.images];
          newImages[index] = re.target.result as string;
          onUpdate({ ...section, images: newImages });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const sectionsWithImages = sections.filter(s => s.images.length > 0);

  return (
    <div className="space-y-12">
      <div className="border-b pb-4 mb-8">
        <h2 className="text-2xl font-bold text-gray-800">본문 이미지 관리</h2>
        <p className="text-sm text-gray-500 mt-2 font-medium">파일 업로드 버튼을 눌러 이미지를 교체하세요.</p>
      </div>

      {sectionsWithImages.map((section) => (
        <div key={section.id} className="grid grid-cols-1 md:grid-cols-4 gap-8 p-8 border border-gray-100 rounded-2xl bg-white shadow-sm">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-gray-700">{section.label}</h3>
          </div>
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {section.images.map((img, idx) => (
              <div key={idx} className="flex flex-col space-y-4 p-5 border-2 border-gray-50 rounded-xl bg-gray-50/30">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-white shadow-sm">
                  <img
                    src={img}
                    alt="preview"
                    className="w-full h-full object-cover"
                    onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/400x225?text=No+Image')}
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-black/70 text-white text-xs font-black rounded-md uppercase tracking-wider">
                    슬롯 {idx + 1}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <input
                    type="file"
                    className="hidden"
                    id={`file-${section.id}-${idx}`}
                    accept="image/*"
                    onChange={(e) => handleFileChange(section, idx, e)}
                  />
                  <label
                    htmlFor={`file-${section.id}-${idx}`}
                    className="flex-1 text-center px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm font-bold cursor-pointer hover:bg-amber-50 hover:border-amber-200 hover:text-amber-800 transition-all shadow-sm active:scale-95"
                  >
                    이미지 교체
                  </label>
                  <button
                    onClick={() => {
                      if(confirm('이미지를 제거하시겠습니까?')) {
                        const newImages = [...section.images];
                        newImages[idx] = '';
                        onUpdate({ ...section, images: newImages });
                      }
                    }}
                    className="px-4 py-2.5 text-gray-400 hover:text-red-500 font-bold text-sm transition-colors rounded-lg hover:bg-red-50"
                  >
                    삭제
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageManager;
