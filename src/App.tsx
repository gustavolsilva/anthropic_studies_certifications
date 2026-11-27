import React, { useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { useStudyStore } from './store/useStudyStore';
import { Topbar } from './components/layout/Topbar';
import { SkilljarSidebar } from './components/layout/SkilljarSidebar';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { SrsPage } from './pages/SrsPage';
import { PlaybooksPage } from './pages/PlaybooksPage';
import { AcademyPage } from './pages/AcademyPage';
import { VaultPage } from './pages/VaultPage';

export const App: React.FC = () => {
  const {
    state,
    setActiveTrack,
    toggleTheme,
    toggleSimLang,
    toggleLessonComplete,
    saveMicroQuizScore,
    toggleAcademyCourse,
    recordExamAttempt,
    reviewFlashcard,
    toggleErrorMastered,
    exportProgressJson,
    importProgressJson,
  } = useStudyStore();

  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <HashRouter>
      <div className="app-shell">
        <Topbar
          activeTrackId={state.activeTrackId}
          onSelectTrack={setActiveTrack}
          theme={state.theme}
          onToggleTheme={toggleTheme}
          simLang={state.simLang}
          onToggleSimLang={toggleSimLang}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
        />

        <div className="workspace-body">
          <SkilljarSidebar
            activeTrackId={state.activeTrackId}
            completedLessons={state.completedLessons}
            open={sidebarOpen}
          />

          <main className="main-content">
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    state={state}
                    onSelectTrack={setActiveTrack}
                    onExportJson={exportProgressJson}
                    onImportJson={importProgressJson}
                  />
                }
              />
              <Route
                path="/lesson/:lessonId"
                element={
                  <LessonPage
                    completedLessons={state.completedLessons}
                    onToggleLessonComplete={toggleLessonComplete}
                    onSaveMicroQuizScore={saveMicroQuizScore}
                  />
                }
              />
              <Route
                path="/simulator"
                element={
                  <SimulatorPage
                    activeTrackId={state.activeTrackId}
                    simLang={state.simLang}
                    onToggleSimLang={toggleSimLang}
                    onRecordAttempt={recordExamAttempt}
                  />
                }
              />
              <Route
                path="/srs"
                element={
                  <SrsPage
                    activeTrackId={state.activeTrackId}
                    simLang={state.simLang}
                    srsProgress={state.srsProgress}
                    errorNotebook={state.errorNotebook}
                    onReviewFlashcard={reviewFlashcard}
                    onToggleErrorMastered={toggleErrorMastered}
                  />
                }
              />
              <Route path="/playbooks" element={<PlaybooksPage />} />
              <Route
                path="/academy"
                element={
                  <AcademyPage
                    completedCourses={state.completedAcademyCourses}
                    onToggleCourse={toggleAcademyCourse}
                  />
                }
              />
              <Route path="/vault" element={<VaultPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;

