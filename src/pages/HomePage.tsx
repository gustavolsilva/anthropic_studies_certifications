/**
 * @file Main Track Hub & Readiness Dashboard. Displays the active track's
 * Pearson VUE scaled readiness gauge, weighted domain breakdown, progressive
 * 5-track roadmap, and JSON progress backup/restore controls.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Download,
  GraduationCap,
  PlayCircle,
  RotateCcw,
  Upload,
} from 'lucide-react';
import {
  ACADEMY_COURSES,
  TRACKS,
  getFlashcardsByTrack,
  getLessonsByTrack,
  getQuestionsByTrack,
  getTrackById,
} from '../data';
import { StudyState, TrackId } from '../types/certification';

interface HomePageProps {
  state: StudyState;
  onSelectTrack: (id: TrackId) => void;
  onExportJson: () => string;
  onImportJson: (text: string) => boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  state,
  onSelectTrack,
  onExportJson,
  onImportJson,
}) => {
  const activeTrack = getTrackById(state.activeTrackId);
  const trackLessons = getLessonsByTrack(activeTrack.id);
  const trackQuestions = getQuestionsByTrack(activeTrack.id);
  const trackCards = getFlashcardsByTrack(activeTrack.id);

  const completedLessonsCount = trackLessons.filter((l) =>
    state.completedLessons.includes(l.id)
  ).length;

  const trackAttempts = state.examAttempts.filter((a) => a.trackId === activeTrack.id);
  const latestAttempt = trackAttempts[0];
  const bestScore = trackAttempts.reduce((max, a) => Math.max(max, a.scaledScore), 0);

  const pendingErrors = Object.values(state.errorNotebook).filter(
    (e) => e.trackId === activeTrack.id && !e.mastered
  ).length;

  const handleDownloadBackup = () => {
    const blob = new Blob([onExportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anthropic-cert-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleUploadBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const ok = onImportJson(reader.result);
        if (!ok) alert('Arquivo JSON inválido.');
      }
    };
    reader.readAsText(file);
  };

  const firstLesson = trackLessons[0];

  return (
    <div className="container-wide">
      {/* Banner de Alerta Blueprint v1.1 + Partner Network */}
      <div
        className="card"
        style={{
          borderLeft: '4px solid var(--brand-clay)',
          marginBottom: 24,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', maxWidth: 780 }}>
          <AlertCircle size={20} color="var(--brand-clay)" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: 13.5 }}>
            <strong>Blueprint v1.1 (07/12/2026) ativo no portal:</strong> CCAO-F, CCDV-F e CCAR-P
            padronizados em <strong>70 questões</strong> (60 pontuadas) e <strong>120 minutos</strong>,
            com nota de corte <strong>720/1000</strong> via Pearson VUE / Claude Partner Network.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn" onClick={handleDownloadBackup}>
            <Download size={14} /> Backup JSON
          </button>
          <label className="btn" style={{ cursor: 'pointer' }}>
            <Upload size={14} /> Restaurar
            <input type="file" accept=".json" onChange={handleUploadBackup} style={{ display: 'none' }} />
          </label>
        </div>
      </div>

      {/* Hero da Trilha Ativa */}
      <section className="card-elevated" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 20 }}>
          <div style={{ flex: '1 1 520px' }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <span className="badge badge-clay">{activeTrack.code}</span>
              <span className="badge badge-slate">Blueprint {activeTrack.blueprintVersion}</span>
              <span className="badge badge-neutral">
                {activeTrack.questionCount} questões · {activeTrack.durationMinutes} min · \${activeTrack.feeUsd} USD
              </span>
            </div>
            <h1 style={{ fontSize: 30, marginBottom: 8 }}>{activeTrack.name}</h1>
            <p style={{ color: 'var(--ink-secondary)', marginBottom: 12 }}>{activeTrack.summary}</p>
            <p style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginBottom: 18 }}>
              {activeTrack.blueprintNote}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {firstLesson && (
                <Link to={`/lesson/${firstLesson.id}`} className="btn btn-primary">
                  <PlayCircle size={16} />
                  <span>Iniciar / Continuar Lições</span>
                </Link>
              )}
              <Link to="/simulator" className="btn">
                <ClipboardCheck size={16} />
                <span>Abrir Simulador ({trackQuestions.length} questões)</span>
              </Link>
              <Link to="/srs" className="btn">
                <RotateCcw size={16} />
                <span>Flashcards ({trackCards.length}) & Erros ({pendingErrors})</span>
              </Link>
            </div>
          </div>

          {/* Gauge de Prontidão */}
          <div
            className="card"
            style={{
              flex: '0 0 270px',
              background: 'var(--bg-canvas)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 600 }}>
                PRONTIDÃO PEARSON VUE
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
                <span className="serif-heading" style={{ fontSize: 38, fontWeight: 600 }}>
                  {latestAttempt ? latestAttempt.scaledScore : '—'}
                </span>
                <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>/ 1000</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 4 }}>
                Corte oficial: <strong>720</strong> · Meta segura: <strong>850</strong>
              </div>
              {bestScore > 0 && (
                <div style={{ fontSize: 12, marginTop: 6, color: 'var(--accent-olive)', fontWeight: 600 }}>
                  Melhor simulado: {bestScore}/1000
                </div>
              )}
            </div>

            <div style={{ marginTop: 14, fontSize: 12.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Lições concluídas</span>
                <strong>
                  {completedLessonsCount}/{trackLessons.length}
                </strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                <span>Academy concluídos</span>
                <strong>
                  {state.completedAcademyCourses.length}/{ACADEMY_COURSES.length}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trilha Progressiva Completa */}
      <section style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ fontSize: 22, margin: 0 }}>Jornada Progressiva Oficial (5 Certificações)</h2>
          <Link to="/vault" style={{ fontSize: 13 }}>
            Ver matriz completa de domínios →
          </Link>
        </div>

        <div className="grid-auto">
          {TRACKS.map((track) => {
            const isSelected = track.id === activeTrack.id;
            const lessons = getLessonsByTrack(track.id);
            const done = lessons.filter((l) => state.completedLessons.includes(l.id)).length;
            const qCount = getQuestionsByTrack(track.id).length;

            return (
              <div
                key={track.id}
                className="card"
                style={{
                  borderColor: isSelected ? 'var(--brand-clay)' : 'var(--border-subtle)',
                  borderWidth: isSelected ? 2 : 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge badge-clay">
                      #{track.order} · {track.code}
                    </span>
                    <span className="badge badge-neutral">{track.level}</span>
                  </div>
                  <h3 style={{ fontSize: 17, margin: '10px 0 6px' }}>{track.name}</h3>
                  <p style={{ fontSize: 12.5, color: 'var(--ink-muted)', margin: 0 }}>
                    {track.domains.length} domínios · {lessons.length} lições · {qCount} questões · \${track.feeUsd}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>
                    {done}/{lessons.length} lições
                  </span>
                  <button
                    type="button"
                    className={`btn ${isSelected ? 'btn-primary' : ''}`}
                    onClick={() => onSelectTrack(track.id)}
                  >
                    {isSelected ? 'Trilha Ativa' : 'Selecionar'}
                    {!isSelected && <ArrowRight size={14} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mapa de Domínios da Trilha Ativa */}
      <section className="card" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ fontSize: 21, margin: 0 }}>
            Pesos Oficiais por Domínio — {activeTrack.code} ({activeTrack.blueprintVersion})
          </h2>
          <span className="badge badge-olive">Soma = 100%</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {activeTrack.domains.map((dom) => {
            const domLessons = trackLessons.filter((l) => l.domainId === dom.id);
            const domDone = domLessons.filter((l) => state.completedLessons.includes(l.id)).length;
            return (
              <div
                key={dom.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-canvas)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>
                    D{dom.number}. {dom.title.pt}{' '}
                    <span style={{ color: 'var(--ink-muted)', fontWeight: 400 }}>
                      ({dom.title.en})
                    </span>
                  </div>
                  <span className="badge badge-clay">{dom.weight}%</span>
                </div>
                <p style={{ fontSize: 12.5, color: 'var(--ink-muted)', margin: '4px 0 8px' }}>
                  {dom.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="sidebar-progress-bar" style={{ flex: 1, marginTop: 0 }}>
                    <div
                      className="sidebar-progress-fill"
                      style={{
                        width: `${domLessons.length ? (domDone / domLessons.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                    {domDone}/{domLessons.length} lições
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Atalhos Rápidos */}
      <div className="grid-3">
        <Link to="/academy" className="card" style={{ color: 'inherit', textDecoration: 'none' }}>
          <GraduationCap size={20} color="var(--brand-clay)" />
          <h3 style={{ fontSize: 17, margin: '8px 0 4px' }}>Anthropic Academy Mapper</h3>
          <p style={{ fontSize: 13, color: 'var(--ink-muted)', margin: 0 }}>
            9 cursos gratuitos oficiais mapeados direto para cada domínio de exame.
          </p>
        </Link>

        <Link to="/vault" className="card" style={{ color: 'inherit', textDecoration: 'none' }}>
          <BookOpen size={20} color="var(--accent-slate)" />
          <h3 style={{ fontSize: 17, margin: '8px 0 4px' }}>Reference Vault & Glossário</h3>
          <p style={{ fontSize: 13, color: 'var(--ink-muted)', margin: 0 }}>
            Termos oficiais, matriz v1.1 e cheat sheets formatados para impressão.
          </p>
        </Link>

        <Link to="/playbooks" className="card" style={{ color: 'inherit', textDecoration: 'none' }}>
          <Award size={20} color="var(--accent-olive)" />
          <h3 style={{ fontSize: 17, margin: '8px 0 4px' }}>Playbooks Hands-On</h3>
          <p style={{ fontSize: 13, color: 'var(--ink-muted)', margin: 0 }}>
            Snippets canônicos de stop_reason, MCP isError, CLAUDE.md e Agent SDK hooks.
          </p>
        </Link>
      </div>
    </div>
  );
};

