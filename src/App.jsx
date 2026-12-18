import React, { useState } from 'react';
import PortalHeader from './components/PortalHeader';
import GoalsCarousel from './components/GoalsCarousel';
import IntegrityCampaign from './components/IntegrityCampaign';
import GoalDetailView from './components/GoalDetailView';
import {
  GlobalSearchModal,
  PlatformEcosystemModal,
  AssistantModal,
  MobileMenuDrawer,
} from './components/PortalModals';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [lang, setLang] = useState('id');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [ecosystemOpen, setEcosystemOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openGoal = (goal) => {
    setSelectedGoal(goal);
    setActiveIndex(goal.id - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="portal-page">
      <PortalHeader
        lang={lang}
        onChangeLang={setLang}
        onNavigateHome={() => setSelectedGoal(null)}
        onOpenSearch={(q = '') => {
          setSearchInitialQuery(typeof q === 'string' ? q : '');
          setSearchOpen(true);
        }}
        onOpenEcosystem={() => setEcosystemOpen(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {selectedGoal ? (
        <GoalDetailView
          goal={selectedGoal}
          lang={lang}
          onBack={() => setSelectedGoal(null)}
          onSelectGoal={openGoal}
        />
      ) : (
        <main>
          <GoalsCarousel
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
            onSelectGoal={openGoal}
            lang={lang}
          />
          <IntegrityCampaign />
        </main>
      )}

      <GlobalSearchModal
        open={searchOpen}
        initialQuery={searchInitialQuery}
        onClose={() => setSearchOpen(false)}
        onSelectGoal={openGoal}
      />
      <PlatformEcosystemModal
        open={ecosystemOpen}
        onClose={() => setEcosystemOpen(false)}
      />
      <AssistantModal
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        onSelectGoal={openGoal}
      />
      <MobileMenuDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        lang={lang}
        onChangeLang={setLang}
        onNavigateHome={() => setSelectedGoal(null)}
      />
    </div>
  );
}
