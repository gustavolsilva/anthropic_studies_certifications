/**
 * @file Collapsible Skilljar-style left syllabus sidebar displaying weighted
 * exam domains, lesson completion state, and overall track progress.
 */
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { CheckCircle2, ChevronDown, ChevronRight, Circle, PlayCircle } from 'lucide-react';
import { getLessonsByTrack, getTrackById } from '../../data';
import { TrackId } from '../../types/certification';

interface SkilljarSidebarProps {
  activeTrackId: TrackId;
  completedLessons: string[];
  open: boolean;
}

export const SkilljarSidebar: React.FC<SkilljarSidebarProps> = ({
  activeTrackId,
  completedLessons,
  open,
}) => {
  const track = getTrackById(activeTrackId);
  const trackLessons = getLessonsByTrack(activeTrackId);

  const [expandedDomains, setExpandedDomains] = useState<Record<string, boolean>>({});

  const toggleDomain = (domainId: string) => {
    setExpandedDomains((prev) => ({
      ...prev,
      [domainId]: prev[domainId] === false,
    }));
  };

  const completedCount = trackLessons.filter((l) => completedLessons.includes(l.id)).length;
  const progressPct =
    trackLessons.length > 0 ? Math.round((completedCount / trackLessons.length) * 100) : 0;

  return (
    <aside className={`skilljar-sidebar no-print ${open ? '' : 'collapsed'}`} aria-label="Syllabus Skilljar">
      <div className="sidebar-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <span className="badge badge-clay">{track.code}</span>
          <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
            {track.blueprintVersion} · {track.passingScore}/1000
          </span>
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, marginTop: 8, lineHeight: 1.35 }}>
          {track.name}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 8 }}>
          <span>Progresso das lições</span>
          <span>
            {completedCount}/{trackLessons.length} ({progressPct}%)
          </span>
        </div>
        <div className="sidebar-progress-bar">
          <div className="sidebar-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <div>
        {track.domains.map((domain) => {
          const domainLessons = trackLessons.filter((l) => l.domainId === domain.id);
          const isOpen = expandedDomains[domain.id] !== false;

          return (
            <div key={domain.id} className="sidebar-domain-group">
              <button
                type="button"
                className="sidebar-domain-btn"
                onClick={() => toggleDomain(domain.id)}
              >
                <div>
                  <div style={{ fontSize: 11, color: 'var(--ink-muted)', fontWeight: 500 }}>
                    Domínio {domain.number} · {domain.weight}% da prova
                  </div>
                  <div style={{ marginTop: 2 }}>{domain.title.pt}</div>
                </div>
                {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </button>

              {isOpen && (
                <div className="sidebar-lesson-list">
                  {domainLessons.length > 0 ? (
                    domainLessons.map((lesson) => {
                      const isDone = completedLessons.includes(lesson.id);
                      return (
                        <NavLink
                          key={lesson.id}
                          to={`/lesson/${lesson.id}`}
                          className={({ isActive }) =>
                            `sidebar-lesson-item ${isActive ? 'active' : ''}`
                          }
                        >
                          <span style={{ marginTop: 2, flexShrink: 0 }}>
                            {isDone ? (
                              <CheckCircle2 size={14} color="var(--accent-olive)" />
                            ) : (
                              <PlayCircle size={14} color="var(--ink-muted)" />
                            )}
                          </span>
                          <span>
                            <span className="mono" style={{ fontSize: 11, opacity: 0.75 }}>
                              {lesson.number}
                            </span>{' '}
                            {lesson.title}
                          </span>
                        </NavLink>
                      );
                    })
                  ) : (
                    <div
                      style={{
                        padding: '6px 10px',
                        fontSize: 12,
                        color: 'var(--ink-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                      }}
                    >
                      <Circle size={10} />
                      <span>
                        {domain.taskStatements.length} objetivo(s) mapeado(s) no blueprint
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

