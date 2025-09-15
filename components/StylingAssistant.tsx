
import React, { useMemo } from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface StylingAssistantProps {
  tips: string | null;
  onGetTips: () => void;
  onClearTips: () => void;
  isLoading: boolean;
  isActionable: boolean;
}

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const StylingAssistant: React.FC<StylingAssistantProps> = ({
  tips,
  onGetTips,
  onClearTips,
  isLoading,
  isActionable,
}) => {
  // Fix: Safely parse tips instead of using dangerouslySetInnerHTML to prevent XSS.
  // This is also more robust to variations in model output.
  const parsedTips = useMemo(() => {
    if (!tips) return [];
    return tips
      .split('\n')
      .map(tip => tip.trim())
      .filter(tip => tip.startsWith('*'))
      .map(tip => tip.substring(1).trim())
      .filter(tip => tip.length > 0);
  }, [tips]);

  return (
    <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Styling Assistant</h2>
      
      {!tips && !isLoading && (
        <>
            <p className="text-sm text-gray-500 mb-4">
                Generated an outfit? Get personalized styling tips from our AI assistant to complete your look.
            </p>
            <button
                onClick={onGetTips}
                disabled={!isActionable}
                className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <SparklesIcon className="w-4 h-4 mr-2" />
                Get Styling Tips
            </button>
        </>
      )}

      {isLoading && (
        <div className="flex items-center justify-center h-24">
            <div className="flex flex-col items-center">
                <SpinnerIcon className="w-6 h-6 text-indigo-600" />
                <p className="text-sm text-gray-500 mt-2">Getting tips...</p>
            </div>
        </div>
      )}

      {tips && !isLoading && parsedTips.length > 0 && (
        <div className="bg-indigo-50 p-3 rounded-lg relative">
            <button 
              onClick={onClearTips}
              className="absolute top-2 right-2 p-1 text-indigo-400 hover:text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
              aria-label="Clear tips"
              title="Clear tips"
            >
                <XIcon />
            </button>
            <ul className="list-none pl-1 space-y-2 text-sm text-gray-700">
              {parsedTips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
        </div>
      )}
    </div>
  );
};
