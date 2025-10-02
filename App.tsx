import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageGenerator from './components/ImageGenerator';
import Converter from './components/Converter';

type Tab = 'image' | 'converter';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('image');

  const renderContent = () => {
    switch (activeTab) {
      case 'image':
        return <ImageGenerator />;
      case 'converter':
        return <Converter />;
      default:
        return <ImageGenerator />;
    }
  };

  const tabClasses = (tabName: Tab) =>
    `px-4 py-2 text-sm sm:text-base font-bold rounded-t-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
      activeTab === tabName
        ? 'bg-slate-800/50 text-yellow-400 border-b-2 border-yellow-400'
        : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
    }`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a192f] to-[#172a46] text-slate-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl mx-auto flex flex-col flex-grow">
        <Header />
        
        <div className="border-b border-slate-700 mb-6">
          <nav className="-mb-px flex space-x-2 sm:space-x-4" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('image')}
              className={tabClasses('image')}
              aria-current={activeTab === 'image' ? 'page' : undefined}
            >
              Tạo Ảnh Trung Thu
            </button>
            <button
              onClick={() => setActiveTab('converter')}
              className={tabClasses('converter')}
              aria-current={activeTab === 'converter' ? 'page' : undefined}
            >
              Chuyển MP4 sang MP3
            </button>
          </nav>
        </div>
        
        <main className="flex-grow">
          {renderContent()}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default App;