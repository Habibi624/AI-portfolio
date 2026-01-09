
import React from 'react';
import { AVATAR_URL } from '../constants.tsx';

interface HeaderProps {
  onToggleDarkMode: () => void;
  isDarkMode: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onToggleDarkMode, isDarkMode }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-surface-light bg-white/80 backdrop-blur-md dark:bg-background-dark/80 dark:border-white/10">
      <div className="mx-auto flex h-20 w-full max-w-[1920px] items-center justify-between px-8 lg:px-12 xl:px-16">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 overflow-hidden rounded-full border border-surface-light bg-surface-light dark:border-white/10 dark:bg-white/5">
            <img alt="Alex profile headshot" className="h-full w-full object-cover" src={AVATAR_URL} />
          </div>
          <span className="text-lg font-bold text-text-main dark:text-white">Alex.Design</span>
        </div>
        
        <nav className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex items-center gap-8">
            <a className="text-base font-medium text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors" href="#about">About</a>
            <a className="text-base font-medium text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors" href="#work">Work</a>
            <a className="text-base font-medium text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors" href="#resume">Resume</a>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors"
              aria-label="Toggle dark mode"
            >
              <span className="material-symbols-outlined text-[24px]">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <a className="rounded-lg bg-primary px-4 md:px-6 py-2.5 text-sm md:text-base font-bold text-white transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20" href="#contact">
              Contact
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};
