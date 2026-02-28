import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { WelcomePage } from './pages/WelcomePage';
import { IslandMapPage } from './pages/IslandMapPage';
import { PracticePage } from './pages/PracticePage';
import { ResultsPage } from './pages/ResultsPage';
import { useGameStore } from './store/gameStore';

function RequirePlayer({ children }: { children: React.ReactNode }) {
  const { playerName } = useGameStore();
  if (!playerName) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route
          path="/map"
          element={
            <RequirePlayer>
              <IslandMapPage />
            </RequirePlayer>
          }
        />
        <Route
          path="/practice/:topicId"
          element={
            <RequirePlayer>
              <PracticePage />
            </RequirePlayer>
          }
        />
        <Route
          path="/results"
          element={
            <RequirePlayer>
              <ResultsPage />
            </RequirePlayer>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
