import { createContext, useContext, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { LoginScreen } from './components/LoginScreen';
import { DashboardA } from './components/DashboardA';
import { SubjectSearch } from './components/SubjectSearch';
import { SubjectDetailA } from './components/SubjectDetailA';
import { SubjectDetailB } from './components/SubjectDetailB';
import { ProfessorSearch } from './components/ProfessorSearch';
import { ProfessorDetail } from './components/ProfessorDetail';
import { RecommendationScreen } from './components/RecommendationScreen';
import { MetricsScreen } from './components/MetricsScreen';
import { SubjectProfessors } from './components/SubjectProfessors';
import { ProfileScreen } from './components/ProfileScreen';


export type Screen =
  | { id: 'home' }
  | { id: 'login' }
  | { id: 'dashboard-a' }
  | { id: 'subject-search-a' }
  | { id: 'subject-detail-a'; subjectId: string }
  | { id: 'professor-search' }
  | { id: 'professor-detail'; professorId: string }
  | { id: 'recommendation' }
  | { id: 'subject-search-b' }
  | { id: 'subject-detail-b'; subjectId: string }
  | { id: 'metrics'; subjectId: string; mode: 'a' | 'b' }
  | { id: 'subject-professors'; subjectId: string; mode: 'a' | 'b' }
  | { id: 'profile' };

type NavContextType = {
  navigate: (screen: Screen) => void;
  goBack: () => void;
};

export const NavContext = createContext<NavContextType>({
  navigate: () => {},
  goBack: () => {},
});

export const useNav = () => useContext(NavContext);

export default function App() {
  const [stack, setStack] = useState<Screen[]>([{ id: 'home' }]);
  const [lastImport, setLastImport] = useState<string | null>(null);

  const current = stack[stack.length - 1];

  const navigate = (screen: Screen) => setStack(prev => [...prev, screen]);
  const goBack = () => setStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));

  return (
    <NavContext.Provider value={{ navigate, goBack }}>
      {/* MARKER-MAKE-KIT-INVOKED */}
      {/* MARKER-MAKE-KIT-DISCOVERY-READ */}
      <div className="min-h-screen bg-background" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        {current.id === 'home' && <HomeScreen />}
        {current.id === 'login' && <LoginScreen />}
        {current.id === 'dashboard-a' && (
          <DashboardA lastImport={lastImport} onImport={(date) => setLastImport(date)} />
        )}
        {current.id === 'subject-search-a' && <SubjectSearch mode="a" />}
        {current.id === 'subject-detail-a' && (
          <SubjectDetailA subjectId={current.subjectId} />
        )}
        {current.id === 'subject-search-b' && <SubjectSearch mode="b" />}
        {current.id === 'subject-detail-b' && (
          <SubjectDetailB subjectId={current.subjectId} />
        )}
        {current.id === 'professor-search' && <ProfessorSearch />}
        {current.id === 'professor-detail' && (
          <ProfessorDetail professorId={current.professorId} />
        )}
        {current.id === 'recommendation' && <RecommendationScreen />}
        {current.id === 'metrics' && (
          <MetricsScreen subjectId={current.subjectId} mode={current.mode} />
        )}
        {current.id === 'subject-professors' && (
          <SubjectProfessors subjectId={current.subjectId} mode={current.mode} />
        )}
        {current.id === 'profile' && <ProfileScreen />}
      </div>
    </NavContext.Provider>
  );
}
