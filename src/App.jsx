import React from 'react';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import BookEngine from './components/BookEngine';

function App() {
  return (
    <div className="h-screen max-h-screen w-screen overflow-hidden selection:bg-amber-600/30 selection:text-amber-900 dark:selection:text-amber-200 flex flex-row items-stretch justify-between relative bg-[#1c150e]">
      {/* Left Sidebar (Chapters & Navigation) */}
      <LeftSidebar />

      {/* Center Scholar Stage (Antique Book Engine) */}
      <main className="flex-1 min-w-0 h-full flex flex-col justify-center items-center overflow-hidden relative">
        <BookEngine />
      </main>

      {/* Right Sidebar (Resume & Guild Social Connections) */}
      <RightSidebar />
    </div>
  );
}

export default App;
