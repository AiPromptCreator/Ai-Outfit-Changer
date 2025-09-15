import React from 'react';
import { InfoIcon } from './icons/InfoIcon';

const WardrobeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16L4 4h16v12" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16M8 20h8M4 16a4 4 0 014-4h8a4 4 0 014 4" />
    </svg>
);

interface HeaderProps {
    onInfoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onInfoClick }) => {
  return (
    <header className="bg-white sticky top-0 z-20 border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <WardrobeIcon />
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">AI Outfit Changer</h1>
          </div>
           <button
            onClick={onInfoClick}
            className="text-gray-500 hover:text-indigo-600 transition-colors"
            aria-label="About this application"
            title="About Virtual Try-On"
          >
            <InfoIcon className="w-6 h-6"/>
          </button>
        </div>
      </div>
    </header>
  );
};
