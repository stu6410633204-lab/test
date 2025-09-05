import React, { useState } from 'react';
import { Page } from '../types';
import { HomeIcon, ContentIcon, QuizIcon, GamesIcon, ResourcesIcon, ContactIcon } from './Icons';

interface HeaderProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const navItems = [
  { page: Page.Home, icon: <HomeIcon /> },
  { page: Page.Content, icon: <ContentIcon /> },
  { page: Page.Quiz, icon: <QuizIcon /> },
  { page: Page.Games, icon: <GamesIcon /> },
  { page: Page.Resources, icon: <ResourcesIcon /> },
  { page: Page.Contact, icon: <ContactIcon /> },
];

const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const NavLink: React.FC<{ page: Page; icon: JSX.Element }> = ({ page, icon }) => (
    <button
      onClick={() => {
        setActivePage(page);
        setIsMenuOpen(false);
      }}
      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        activePage === page
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'
      }`}
    >
      {icon}
      <span>{page}</span>
    </button>
  );

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" /></svg>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-blue-700">คณิตศาสตร์ ม.6 - ครูธนันชัย</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map(item => (
              <NavLink key={item.page} page={item.page} icon={item.icon} />
            ))}
          </nav>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-blue-700 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <nav className="px-2 pt-2 pb-4 space-y-2">
             {navItems.map(item => (
                <button
                    key={item.page}
                    onClick={() => {
                        setActivePage(item.page);
                        setIsMenuOpen(false);
                    }}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 ${
                        activePage === item.page
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'
                    }`}
                    >
                    {item.icon}
                    <span>{item.page}</span>
                </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;