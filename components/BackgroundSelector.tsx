import React, { useRef } from 'react';
import type { SelectedBackground } from '../types';
import { BACKGROUND_OPTIONS } from '../constants';
import { UploadIcon } from './icons/UploadIcon';
import { CheckIcon } from './icons/CheckIcon';

interface BackgroundSelectorProps {
  selectedBackground: SelectedBackground;
  onBackgroundChange: (background: SelectedBackground) => void;
  onBackgroundUpload: (file: File) => void;
  isLoading: boolean;
}

const ORIGINAL_BACKGROUND: SelectedBackground = { type: 'original', value: 'original' };

export const BackgroundSelector: React.FC<BackgroundSelectorProps> = ({ selectedBackground, onBackgroundChange, onBackgroundUpload, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onBackgroundUpload(file);
      event.target.value = ''; // Reset file input
    }
  };
  
  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const colorOptions = BACKGROUND_OPTIONS.filter(o => o.type === 'color');
  const imageOptions = BACKGROUND_OPTIONS.filter(o => o.type === 'image');

  const renderSelectionIndicator = () => (
    <div className="absolute inset-0 bg-indigo-600 bg-opacity-70 flex items-center justify-center rounded-lg">
      <CheckIcon className="w-6 h-6 text-white" />
    </div>
  );

  return (
    <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 mt-8">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Choose Background</h2>
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium text-gray-600 mb-2">Style</h3>
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => onBackgroundChange(ORIGINAL_BACKGROUND)}
              disabled={isLoading}
              className="relative aspect-square bg-gray-200 rounded-lg text-xs font-semibold text-gray-700 hover:border-indigo-500 border-2 border-transparent disabled:opacity-50 transition-all flex items-center justify-center text-center p-1"
              title="Keep original background"
            >
              Keep Original
              {selectedBackground.type === 'original' && (
                <div className="absolute inset-0 border-2 border-indigo-600 rounded-lg pointer-events-none"></div>
              )}
            </button>
            {colorOptions.map(option => (
              <button
                key={option.id}
                onClick={() => onBackgroundChange({ type: 'color', value: option.value })}
                disabled={isLoading}
                className="relative aspect-square rounded-lg hover:opacity-80 border-2 border-gray-200 disabled:opacity-50 transition-opacity"
                style={{ backgroundColor: option.value }}
                title={option.name}
              >
                {selectedBackground.type === 'color' && selectedBackground.value === option.value && renderSelectionIndicator()}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-600 mb-2">Images</h3>
          <div className="grid grid-cols-4 gap-2">
             <button
              onClick={triggerFileSelect}
              disabled={isLoading}
              className="relative aspect-square bg-gray-100 rounded-lg hover:bg-gray-200 border-2 border-dashed border-gray-300 disabled:opacity-50 transition-all flex flex-col items-center justify-center text-center p-1"
              title="Upload custom background"
            >
              <UploadIcon className="w-5 h-5 text-gray-500 mb-1" />
              <span className="text-xs text-gray-600 font-medium">Upload</span>
              {selectedBackground.type === 'upload' && (
                 <div className="absolute inset-0 border-2 border-indigo-600 rounded-lg pointer-events-none bg-indigo-500 bg-opacity-20"></div>
              )}
            </button>
             <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/png, image/jpeg" />

            {imageOptions.map(option => (
              <button
                key={option.id}
                onClick={() => onBackgroundChange({ type: 'image', value: option.value })}
                disabled={isLoading}
                className="relative aspect-square rounded-lg group overflow-hidden disabled:opacity-50"
                title={option.name}
              >
                <img src={option.value} alt={option.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                {selectedBackground.type === 'image' && selectedBackground.value === option.value && renderSelectionIndicator()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};