import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface BottomNavProps {
  activeTab?: 'home' | 'shop' | 'settings';
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab = 'home' }) => {
  return (
    <nav className="sticky bottom-0 left-0 right-0 z-20 mx-auto w-full border-t border-border-light bg-background-light/90 pt-2.5 pb-8 backdrop-blur-sm dark:border-border-dark dark:bg-background-dark/90">
      <div className="flex h-14 justify-around">
        <Link to="/" className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-primary' : 'text-text-secondary-light dark:text-text-secondary-dark'}`}>
          <span className={`material-symbols-outlined ${activeTab === 'home' ? 'filled' : ''}`}>grid_view</span>
          <span className="text-xs font-medium">Tổng Quan</span>
        </Link>
        <Link to="/" className={`flex flex-col items-center gap-1 ${activeTab === 'shop' ? 'text-primary' : 'text-text-secondary-light dark:text-text-secondary-dark'}`}>
          <span className={`material-symbols-outlined ${activeTab === 'shop' ? 'filled' : ''}`}>store</span>
          <span className="text-xs font-medium">iShop</span>
        </Link>
        <Link to="/settings" className={`flex flex-col items-center gap-1 ${activeTab === 'settings' ? 'text-primary' : 'text-text-secondary-light dark:text-text-secondary-dark'}`}>
          <span className={`material-symbols-outlined ${activeTab === 'settings' ? 'filled' : ''}`}>settings</span>
          <span className="text-xs font-medium">Cài đặt</span>
        </Link>
      </div>
    </nav>
  );
};

export default BottomNav;