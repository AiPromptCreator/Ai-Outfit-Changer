import React, { useRef, useEffect, useState } from 'react';
import type { Model } from '../types';
import { PRESET_MODELS } from '../constants';
import { UploadIcon } from './icons/UploadIcon';
import { CheckIcon } from './icons/CheckIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ModelSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectModel: (model: Model) => void;
  onModelUpload: (file: File) => void;
  onModelDelete: (modelId: string | number) => void;
  currentModel: Model;
  userModels: Model[];
}

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);


export const ModelSelectorModal: React.FC<ModelSelectorModalProps> = ({
  isOpen,
  onClose,
  onSelectModel,
  onModelUpload,
  onModelDelete,
  currentModel,
  userModels
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      setShow(true);
      window.addEventListener('keydown', handleKeyDown);
    } else {
      setShow(false)
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);


  if (!isOpen && !show) return null;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      onModelUpload(event.target.files[0]);
      event.target.value = ''; // Reset file input
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onModelUpload(file);
      } else {
        alert('Please drop an image file (e.g., PNG, JPG).');
      }
      e.dataTransfer.clearData();
    }
  };

  const renderModelButton = (model: Model, isUserUpload: boolean) => {
    const isSelected = currentModel.id === model.id;
    return (
      <div key={model.id} className="relative group aspect-w-3 aspect-h-4">
        <button
          onClick={() => onSelectModel(model)}
          className="w-full h-full bg-gray-200 rounded-lg overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          aria-label={`Select ${model.name}`}
        >
          <img
            src={model.src}
            alt={model.name}
            className="w-full h-full object-cover object-center transition-transform group-hover:scale-110"
          />
          {isSelected && (
            <div className="absolute inset-0 bg-indigo-600 bg-opacity-70 flex items-center justify-center ring-2 ring-indigo-500 rounded-lg">
              <CheckIcon className="w-8 h-8 text-white" />
            </div>
          )}
        </button>
        {isUserUpload && !isSelected && (
            <button 
              onClick={(e) => { e.stopPropagation(); onModelDelete(model.id); }} 
              className="absolute top-2 right-2 z-10 p-1.5 bg-red-600 text-white rounded-full shadow-md hover:bg-red-700 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" 
              aria-label={`Delete ${model.name}`}
              title={`Delete ${model.name}`}
            >
              <TrashIcon className="w-4 h-4" />
            </button>
        )}
      </div>
    );
  };


  return (
    <div
      className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4 transition-opacity duration-300 backdrop-blur-sm ${show ? 'opacity-100' : 'opacity-0'}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="model-selector-title"
    >
      <div
        className={`bg-white rounded-lg shadow-xl w-full max-w-3xl p-6 relative transition-all duration-300 ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        onClick={(e) => e.stopPropagation()}
        onDragEnter={handleDragEnter}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-20"
          aria-label="Close model selector"
        >
          <XIcon />
        </button>
        <h2 id="model-selector-title" className="text-2xl font-bold text-gray-800 mb-6">
          Choose a Model
        </h2>

        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-3 -mr-3">
          {userModels.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Your Uploads</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {userModels.map(model => renderModelButton(model, true))}
              </div>
            </div>
          )}

          <div>
             <h3 className="text-lg font-semibold text-gray-700 mb-3">Preset Models</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              <button
                onClick={triggerFileSelect}
                className="aspect-w-3 aspect-h-4 bg-gray-100 rounded-lg hover:bg-gray-200 border-2 border-dashed border-gray-300 transition-all flex flex-col items-center justify-center text-center p-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                title="Upload your own model image"
              >
                <UploadIcon className="w-8 h-8 text-gray-500 mb-2" />
                <span className="text-sm text-gray-600 font-semibold">Upload Photo</span>
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg"
              />

              {PRESET_MODELS.map((model) => renderModelButton(model, false))}
            </div>
          </div>
        </div>

        {isDragging && (
          <div 
            className="absolute inset-0 z-10 bg-white bg-opacity-90 rounded-lg border-4 border-dashed border-indigo-500 flex flex-col items-center justify-center"
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <UploadIcon className="w-12 h-12 text-indigo-500 mb-4 animate-bounce" />
            <p className="text-xl font-semibold text-indigo-700">Drop Image to Upload</p>
          </div>
        )}

      </div>
    </div>
  );
};