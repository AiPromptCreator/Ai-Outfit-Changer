import React from 'react';
import type { Model } from '../types';
import { UsersIcon } from './icons/UsersIcon';
import { ResetIcon } from './icons/ResetIcon';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { WandIcon } from './icons/WandIcon';
// Fix: Import SpinnerIcon to show a loading state.
import { SpinnerIcon } from './icons/SpinnerIcon';

interface ModelViewProps {
  model: Model;
  isLoading: boolean;
  error: string | null;
  onOpenModelSelector: () => void;
  onReset: () => void;
  isOutfitGenerated: boolean;
  onGenerateVariation: () => void;
}

export const ModelView: React.FC<ModelViewProps> = ({ model, isLoading, error, onOpenModelSelector, onReset, isOutfitGenerated, onGenerateVariation }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-700">Model</h2>
        <div className="flex items-center space-x-2">
           <button 
              onClick={onReset} 
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
              disabled={isLoading}
              title="Reset to the default model and background"
            >
              <ResetIcon className="w-4 h-4 mr-2"/>
              Reset
            </button>

            {isOutfitGenerated && !isLoading && (
                 <button 
                    onClick={onGenerateVariation} 
                    className="flex items-center px-3 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
                    disabled={isLoading}
                    title="Generate a creative variation of the current outfit"
                >
                    <WandIcon className="w-4 h-4 mr-2"/>
                    Generate Variation
                </button>
            )}

           <button 
              onClick={onOpenModelSelector} 
              className="flex items-center px-3 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
              disabled={isLoading}
              title="Choose a different model or upload your own"
            >
              <UsersIcon className="w-4 h-4 mr-2"/>
              Change Model
            </button>
        </div>
      </div>
      <div className="aspect-w-3 aspect-h-4 bg-gray-200 rounded-lg overflow-hidden relative flex-grow">
        <img
          src={model.src}
          alt={model.name}
          className="w-full h-full object-contain object-center"
        />
        {/* Fix: Add a loading overlay to provide visual feedback during generation. */}
        {isLoading && (
          <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex flex-col items-center justify-center p-4 rounded-lg">
            <SpinnerIcon className="w-10 h-10 text-white" />
            <p className="text-white mt-2 font-semibold">Generating...</p>
          </div>
        )}
        {error && !isLoading && (
           <div className="absolute inset-0 bg-gray-900 bg-opacity-80 flex flex-col items-center justify-center p-4 rounded-lg text-center">
             <AlertTriangleIcon className="w-10 h-10 text-yellow-400 mb-4" />
            <p className="text-white font-semibold max-w-sm">{error}</p>
          </div>
        )}
      </div>
    </div>
  );
};
