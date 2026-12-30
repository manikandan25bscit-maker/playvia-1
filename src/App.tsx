import { useState } from 'react'
import { Landmark } from 'lucide-react'
import { BadgesModal } from './components/BadgesModal'
import { DashboardView } from './components/DashboardView'
import { GlossaryView } from './components/GlossaryView'
import { HomeView } from './components/HomeView'
import { LearnView } from './components/LearnView'
import { Navbar } from './components/Navbar'
import { ProfileView } from './components/ProfileView'
import { QuizzesView } from './components/QuizzesView'
import { RegisterView } from './components/RegisterView'
import { ScenariosView } from './components/ScenariosView'
import { ProgressProvider } from './context/ProgressContext'
import { getCurrentSession } from './utils/auth'
import type { NavTab } from './types'

function PlayviaShell() {
  const [activeTab, setActiveTab] = useState<NavTab>(() =>
    getCurrentSession() ? 'home' : 'register',
  )
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null)
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null)
  const [badgesOpen, setBadgesOpen] = useState(false)

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab)
    if (tab !== 'learn') setSelectedModuleId(null)
    if (tab !== 'scenarios') setSelectedScenarioId(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenModule = (id: string) => {
    setSelectedModuleId(id)
    setActiveTab('learn')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenScenario = (id: string) => {
    setSelectedScenarioId(id)
    setActiveTab('scenarios')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="civic-grid-bg flex min-h-screen flex-col pb-20 md:pb-0">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenBadges={() => setBadgesOpen(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 sm:py-10">
        {activeTab === 'home' && (
          <HomeView
            onSelectTab={handleSelectTab}
            onOpenModule={handleOpenModule}
            onOpenScenario={handleOpenScenario}
          />
        )}
        {activeTab === 'dashboard' && (
          <DashboardView
            onSelectTab={handleSelectTab}
            onOpenModule={handleOpenModule}
            onOpenScenario={handleOpenScenario}
          />
        )}
        {activeTab === 'learn' && (
          <LearnView
            selectedModuleId={selectedModuleId}
            onSelectModule={setSelectedModuleId}
          />
        )}
        {activeTab === 'scenarios' && (
          <ScenariosView
            selectedScenarioId={selectedScenarioId}
            onSelectScenario={setSelectedScenarioId}
          />
        )}
        {activeTab === 'quizzes' && <QuizzesView />}
        {activeTab === 'glossary' && <GlossaryView />}
        {activeTab === 'register' && (
          <RegisterView onComplete={() => handleSelectTab('home')} />
        )}
        {activeTab === 'profile' && <ProfileView onSelectTab={handleSelectTab} />}
      </main>

      <footer className="border-t border-[#14213D]/10 bg-white/60 py-6 text-xs text-[#14213D]/60 dark:border-white/10 dark:bg-slate-900/50 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2 font-semibold text-[#14213D] dark:text-white">
            <Landmark className="h-4 w-4 text-[#D95D39]" />
            <span>Playvia</span>
            <span className="font-normal text-[#14213D]/55 dark:text-slate-400">
              — Learn how democracy works, by playing it.
            </span>
          </div>
          <div>Nonpartisan civic literacy · Progress saved locally on your device.</div>
        </div>
      </footer>

      <BadgesModal open={badgesOpen} onClose={() => setBadgesOpen(false)} />
    </div>
  )
}

export function App() {
  return (
    <ProgressProvider>
      <PlayviaShell />
    </ProgressProvider>
  )
}

export default App
