import { useEffect, useState } from 'react';
import { useAppStore } from './store/useAppStore';
import { TeddyHero } from './components/TeddyHero';
import { MiniCalendar } from './components/MiniCalendar';
import { SickModeBanner } from './components/SickModeBanner';
import { MissionCard } from './components/MissionCard';
import { AddMissionModal } from './components/AddMissionModal';
import { SettingsModal } from './components/SettingsModal';
import { StatsView } from './components/StatsView';
// format import removed as unused

function App() {
  const { processMidnightReset, missions, streakData } = useAppStore();
  const [activeTab, setActiveTab] = useState<'home' | 'stats' | 'teddy'>('home');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  useEffect(() => {
    processMidnightReset();
  }, [processMidnightReset]);

  // Derived state
  const activeMissions = missions;
  const completedCount = missions.filter(m => m.isCompleted || m.isSkipped).length;
  const totalCount = missions.length;

  return (
    <div className="min-h-screen bg-bg-light font-inter text-deep-navy max-w-md mx-auto relative overflow-hidden flex flex-col">
      {/* Header */}
      <header className="px-5 py-4 flex justify-between items-center bg-transparent relative z-10 shrink-0">
        <button
          className="text-2xl text-deep-navy"
          onClick={() => setActiveTab('home')}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        </button>
        <h1 className="text-lg font-bold font-poppins">
          {activeTab === 'home' ? 'Dashboard' :
            activeTab === 'stats' ? 'Analytics' : 'Companion'}
        </h1>
        <button className="text-xl text-deep-navy">
          🔔
        </button>
      </header>

      {/* Main Content Area - Scrollable */}
      <main className="flex-1 overflow-y-auto pb-28 no-scrollbar">
        {activeTab === 'home' && (
          <>
            <SickModeBanner />
            <TeddyHero />
            <MiniCalendar />

            <div className="px-5 mb-4 flex justify-between items-end">
              <h2 className="text-xl font-bold font-poppins">Today's Missions</h2>
              {!streakData.isSickModeActive && totalCount > 0 && (
                <span className="text-xs text-teddy-orange bg-teddy-orange/10 px-3 py-1 rounded-full font-bold">
                  {totalCount - completedCount} left
                </span>
              )}
            </div>

            <div className="px-4 space-y-3">
              {streakData.isSickModeActive ? (
                <div className="text-center py-8 bg-white rounded-3xl mx-2 shadow-sm">
                  <p className="text-4xl mb-3">😴</p>
                  <p className="font-medium text-deep-navy">Focus on resting.</p>
                  <p className="text-sm text-text-gray mt-1">Missions paused for now.</p>
                </div>
              ) : (
                <>
                  {activeMissions.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                      No missions yet. Add one!
                    </div>
                  ) : (
                    activeMissions.map(mission => (
                      <MissionCard
                        key={mission.id}
                        mission={mission}
                      />
                    ))
                  )}

                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="w-full py-3 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 font-bold hover:border-teddy-orange hover:text-teddy-orange transition-colors"
                  >
                    + Add Mission
                  </button>
                </>
              )}
            </div>
          </>
        )}

        {activeTab === 'stats' && <StatsView />}

        {activeTab === 'teddy' && (
          <div className="pt-10 flex flex-col items-center">
            <TeddyHero />
            <div className="px-8 text-center text-gray-500 mt-4">
              <p>Chat with Teddy is coming soon!</p>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Nav - Fixed */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-3 px-6 flex justify-between items-center rounded-t-3xl shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] max-w-md mx-auto z-40">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-teddy-orange' : 'text-gray-300 hover:text-deep-navy'}`}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'stats' ? 'text-teddy-orange' : 'text-gray-300 hover:text-deep-navy'}`}
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M2 10a8 8 0 018-8v8h8a8 8 0 11-16 0z" /><path d="M12 2.252A8.014 8.014 0 0117.748 8H12V2.252z" /></svg>
          <span className="text-[10px] font-medium">Stats</span>
        </button>
        <button
          onClick={() => setActiveTab('teddy')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'teddy' ? 'text-teddy-orange' : 'text-gray-300 hover:text-deep-navy'}`}
        >
          <span className="text-xl">🐾</span>
          <span className="text-[10px] font-medium">Teddy</span>
        </button>
        <button
          onClick={() => setIsSettingsModalOpen(true)}
          className="flex flex-col items-center gap-1 text-gray-300 hover:text-deep-navy transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg>
          <span className="text-[10px] font-medium">Settings</span>
        </button>
      </div>

      {/* Modals */}
      <AddMissionModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      <SettingsModal isOpen={isSettingsModalOpen} onClose={() => setIsSettingsModalOpen(false)} />
    </div>
  );
}

export default App;
