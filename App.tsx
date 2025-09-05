
import React, { useState } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ContentPage from './pages/ContentPage';
import QuizPage from './pages/QuizPage';
import GamesPage from './pages/GamesPage';
import ResourcesPage from './pages/ResourcesPage';
import ContactPage from './pages/ContactPage';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>(Page.Home);

  const renderPage = () => {
    switch (activePage) {
      case Page.Home:
        return <HomePage />;
      case Page.Content:
        return <ContentPage />;
      case Page.Quiz:
        return <QuizPage />;
      case Page.Games:
        return <GamesPage />;
      case Page.Resources:
        return <ResourcesPage />;
      case Page.Contact:
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
