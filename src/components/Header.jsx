import React from 'react';
import { ArrowLeft, History, Home, Crown } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const Header = ({ currentView, onViewChange, hasHistory, isPremium }) => {
  return (
    <header className="bg-surface shadow-card sticky top-0 z-50">
      <div className="container mx-auto px-4 py-md max-w-4xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-md">
            {currentView !== 'home' && (
              <button
                onClick={() => onViewChange('home')}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Go back"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
            )}
            
            <button
              onClick={() => onViewChange('home')}
              className="flex items-center space-x-2 text-primary font-bold text-xl"
            >
              <Home className="w-6 h-6" />
              <span className="hidden sm:block">TuneFinder</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-md">
            {isPremium && (
              <div className="flex items-center space-x-1 bg-accent bg-opacity-10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                <Crown className="w-4 h-4" />
                <span className="hidden sm:block">Premium</span>
              </div>
            )}
            
            {hasHistory && (
              <button
                onClick={() => onViewChange('history')}
                className={`p-2 rounded-lg transition-colors ${
                  currentView === 'history' 
                    ? 'bg-primary text-white' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
                aria-label="View history"
              >
                <History className="w-5 h-5" />
              </button>
            )}
            
            <div className="hidden sm:block">
              <ConnectButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;