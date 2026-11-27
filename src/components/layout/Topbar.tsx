/**
 * @file Persistent Skilljar-style top navigation bar with track switcher,
 * PT/EN simulator language toggle, and Anthropic Ivory/Carbon theme switch.
 */
import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Moon,
  PanelLeft,
  RotateCcw,
  Sun,
  Terminal,
} from 'lucide-react';
import { TRACKS } from '../../data';
import { Lang, Theme, TrackId } from '../../types/certification';

interface TopbarProps {
  activeTrackId: TrackId;
  onSelectTrack: (id: TrackId) => void;
  theme: Theme;
  onToggleTheme: () => void;
  simLang: Lang;
  onToggleSimLang: () => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({
  activeTrackId,
  onSelectTrack,
  theme,
  onToggleTheme,
  simLang,
  onToggleSimLang,
  sidebarOpen,
  onToggleSidebar,
}) => {
  return (
    <header className="topbar no-print">
      <div className="topbar-left">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={onToggleSidebar}
          aria-label="Alternar barra lateral do curso"
          title={sidebarOpen ? 'Recolher syllabus' : 'Abrir syllabus'}
          style={{ padding: '6px 8px' }}
        >
          <PanelLeft size={18} />
        </button>

        <NavLink to="/" className="brand-mark">
          <span className="brand-pill">A</span>
          <span>Anthropic Cert Prep</span>
          <span className="badge badge-neutral" style={{ fontSize: '10.5px' }}>
            Academy × Skilljar
          </span>
        </NavLink>

        <nav className="topbar-nav" aria-label="Navegação principal">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={15} />
            <span>Hub</span>
          </NavLink>
          <NavLink to="/simulator" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <ClipboardCheck size={15} />
            <span>Simulador</span>
          </NavLink>
          <NavLink to="/srs" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <RotateCcw size={15} />
            <span>Revisão SRS</span>
          </NavLink>
          <NavLink to="/playbooks" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Terminal size={15} />
            <span>Playbooks</span>
          </NavLink>
          <NavLink to="/academy" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <GraduationCap size={15} />
            <span>Academy</span>
          </NavLink>
          <NavLink to="/vault" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <BookOpen size={15} />
            <span>Referência</span>
          </NavLink>
        </nav>
      </div>

      <div className="topbar-right">
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink-muted)' }}>
          <Layers size={14} />
          <select
            className="select"
            value={activeTrackId}
            onChange={(e) => onSelectTrack(e.target.value as TrackId)}
            aria-label="Selecionar trilha de certificação"
            style={{ padding: '5px 10px', fontWeight: 600 }}
          >
            {TRACKS.map((track) => (
              <option key={track.id} value={track.id}>
                {track.code} ({track.blueprintVersion})
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="btn"
          onClick={onToggleSimLang}
          title="Idioma do Simulador Pearson VUE (PT / EN)"
          style={{ padding: '5px 10px', fontSize: 12, fontWeight: 600 }}
        >
          {simLang === 'pt' ? 'PT → EN' : 'EN (Exam)'}
        </button>

        <button
          type="button"
          className="btn btn-ghost"
          onClick={onToggleTheme}
          aria-label="Alternar tema claro/escuro"
          title={theme === 'light' ? 'Ativar Carbon Dark Mode' : 'Ativar Ivory Light Mode'}
          style={{ padding: '6px 8px' }}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
};

