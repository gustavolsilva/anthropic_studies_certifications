/**
 * @file Pearson VUE-style exam simulator supporting Practice (immediate rationale)
 * and Timed Exam (120m countdown) modes, instant PT/EN switching, option shuffling,
 * scaled 100–1000 scoring (720 pass cutoff), and automatic Error Notebook logging.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { getQuestionsByTrack, getScenariosByTrack, getTrackById } from '../data';
import { ExamAttempt, Lang, Question, TrackId } from '../types/certification';

interface SimulatorPageProps {
  activeTrackId: TrackId;
  simLang: Lang;
  onToggleSimLang: () => void;
  onRecordAttempt: (
    attempt: ExamAttempt,
    missed: Array<{ questionId: string; domainId: string }>,
    flagged: Array<{ questionId: string; domainId: string }>
  ) => void;
}

export const SimulatorPage: React.FC<SimulatorPageProps> = ({
  activeTrackId,
  simLang,
  onToggleSimLang,
  onRecordAttempt,
}) => {
  const track = getTrackById(activeTrackId);
  const allQuestions = useMemo(() => getQuestionsByTrack(activeTrackId), [activeTrackId]);
  const scenarios = useMemo(() => getScenariosByTrack(activeTrackId), [activeTrackId]);

  const [mode, setMode] = useState<'setup' | 'running' | 'report'>('setup');
  const [examMode, setExamMode] = useState<'exam' | 'practice'>('practice');
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(120 * 60);
  const [startEpoch, setStartEpoch] = useState<number>(Date.now());
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);

  useEffect(() => {
    if (mode !== 'running' || examMode !== 'exam') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, examMode]);

  const startSession = (chosenMode: 'exam' | 'practice') => {
    const filtered =
      selectedDomain === 'all'
        ? allQuestions
        : allQuestions.filter((q) => q.domainId === selectedDomain);
    const pool = (filtered.length > 0 ? filtered : allQuestions).map((q) => {
      const shuffledOptions = [...q.options];
      for (let i = shuffledOptions.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
      }
      return { ...q, options: shuffledOptions };
    });

    setExamMode(chosenMode);
    setSessionQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setRevealed({});
    setFlags({});
    setSecondsLeft(track.durationMinutes * 60);
    setStartEpoch(Date.now());
    setLastAttempt(null);
    setMode('running');
  };

  const currentQuestion = sessionQuestions[currentIdx];
  const currentScenario = scenarios.find((s) => s.id === currentQuestion?.scenarioId);

  const toggleOption = (q: Question, optionId: string) => {
    if (examMode === 'practice' && revealed[q.id]) return;

    setAnswers((prev) => {
      const current = prev[q.id] ?? [];
      if (q.selectCount === 1) {
        return { ...prev, [q.id]: [optionId] };
      }
      if (current.includes(optionId)) {
        return { ...prev, [q.id]: current.filter((id) => id !== optionId) };
      }
      if (current.length >= q.selectCount) {
        return { ...prev, [q.id]: [...current.slice(1), optionId] };
      }
      return { ...prev, [q.id]: [...current, optionId] };
    });
  };

  const isQuestionCorrect = (q: Question): boolean => {
    const picked = answers[q.id] ?? [];
    const correctIds = q.options.filter((o) => o.isCorrect).map((o) => o.id);
    if (picked.length !== correctIds.length) return false;
    return correctIds.every((id) => picked.includes(id));
  };

  const finishExam = () => {
    const domainBreakdown: Record<string, { correct: number; total: number }> = {};
    const missed: Array<{ questionId: string; domainId: string }> = [];
    const flaggedList: Array<{ questionId: string; domainId: string }> = [];

    let correctCount = 0;

    for (const q of sessionQuestions) {
      if (!domainBreakdown[q.domainId]) {
        domainBreakdown[q.domainId] = { correct: 0, total: 0 };
      }
      domainBreakdown[q.domainId].total += 1;

      const ok = isQuestionCorrect(q);
      if (ok) {
        correctCount += 1;
        domainBreakdown[q.domainId].correct += 1;
      } else {
        missed.push({ questionId: q.id, domainId: q.domainId });
      }

      if (flags[q.id]) {
        flaggedList.push({ questionId: q.id, domainId: q.domainId });
      }
    }

    const ratio = sessionQuestions.length > 0 ? correctCount / sessionQuestions.length : 0;
    const scaledScore = Math.round(100 + ratio * 900);

    const attempt: ExamAttempt = {
      id: `att-${Date.now()}`,
      trackId: activeTrackId,
      mode: examMode,
      dateIso: new Date().toISOString(),
      durationSeconds: Math.round((Date.now() - startEpoch) / 1000),
      totalQuestions: sessionQuestions.length,
      correctCount,
      scaledScore,
      passed: scaledScore >= track.passingScore,
      domainBreakdown,
    };

    onRecordAttempt(attempt, missed, flaggedList);
    setLastAttempt(attempt);
    setMode('report');
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (mode === 'setup') {
    return (
      <div className="container-reading">
        <div className="card-elevated">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
            <span className="badge badge-clay">Simulador Pearson VUE · {track.code}</span>
            <button type="button" className="btn" onClick={onToggleSimLang}>
              Idioma atual: {simLang === 'pt' ? 'Português (PT-BR)' : 'English (Official Exam)'}
            </button>
          </div>

          <h1 style={{ fontSize: 28, marginTop: 12, marginBottom: 8 }}>{track.name}</h1>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: 18 }}>
            Questões baseadas em cenários de produção com alternância instantânea PT/EN, escala oficial
            100–1000 (corte <strong>{track.passingScore}</strong>) e envio automático de erros para o seu
            Caderno de Erros.
          </p>

          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
              Filtrar por Domínio (ou simular prova completa):
            </label>
            <select
              className="select"
              style={{ width: '100%' }}
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
            >
              <option value="all">Todos os domínios ({allQuestions.length} questões disponíveis)</option>
              {track.domains.map((d) => {
                const count = allQuestions.filter((q) => q.domainId === d.id).length;
                return (
                  <option key={d.id} value={d.id}>
                    D{d.number}: {d.title.pt} ({d.weight}% · {count} questões)
                  </option>
                );
              })}
            </select>
          </div>

          <div className="grid-2">
            <div className="card" style={{ background: 'var(--bg-canvas)' }}>
              <h3 style={{ fontSize: 18, marginBottom: 6 }}>Modo Treino Guiado</h3>
              <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 14 }}>
                Feedback imediato após cada questão explicando a certa, cada distrator e a fonte oficial.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => startSession('practice')}>
                <Play size={15} /> Iniciar Treino
              </button>
            </div>

            <div className="card" style={{ background: 'var(--bg-canvas)' }}>
              <h3 style={{ fontSize: 18, marginBottom: 6 }}>Modo Exame (120 min)</h3>
              <p style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 14 }}>
                Cronômetro regressivo, bandeira de revisão e relatório ponderado ao finalizar.
              </p>
              <button type="button" className="btn" onClick={() => startSession('exam')}>
                <Clock size={15} /> Iniciar Exame Cronometrado
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'report' && lastAttempt) {
    return (
      <div className="container-reading">
        <div className="card-elevated">
          <span className={`badge ${lastAttempt.passed ? 'badge-olive' : 'badge-danger'}`}>
            {lastAttempt.passed ? 'APROVADO NO SIMULADO (≥ 720)' : 'ABAIXO DO CORTE (< 720)'}
          </span>
          <h1 style={{ fontSize: 32, marginTop: 10, marginBottom: 6 }}>
            Pontuação Escalada: {lastAttempt.scaledScore} / 1000
          </h1>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Acertos: <strong>{lastAttempt.correctCount}/{lastAttempt.totalQuestions}</strong> · Meta
            segura recomendada: <strong>850/1000</strong>. Questões erradas ou marcadas foram
            enviadas para a sua aba de Revisão SRS.
          </p>

          <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {track.domains.map((dom) => {
              const stat = lastAttempt.domainBreakdown[dom.id];
              if (!stat) return null;
              const pct = Math.round((stat.correct / stat.total) * 100);
              return (
                <div key={dom.id} className="card" style={{ padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                    <strong>
                      D{dom.number}. {dom.title.pt} ({dom.weight}%)
                    </strong>
                    <span>
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
            <button type="button" className="btn btn-primary" onClick={() => setMode('setup')}>
              <RotateCcw size={15} /> Novo Simulado
            </button>
            <Link to="/srs" className="btn">
              Revisar Erros no Caderno SRS
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const picked = answers[currentQuestion.id] ?? [];
  const isRevealed = examMode === 'practice' && Boolean(revealed[currentQuestion.id]);
  const domain = track.domains.find((d) => d.id === currentQuestion.domainId);

  return (
    <div className="container-reading">
      <div
        className="card"
        style={{
          marginBottom: 16,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-clay">
            Questão {currentIdx + 1}/{sessionQuestions.length}
          </span>
          {domain && <span className="badge badge-slate">D{domain.number} · {domain.weight}%</span>}
          {currentQuestion.selectCount > 1 && (
            <span className="badge badge-danger">
              {simLang === 'pt'
                ? `Selecione ${currentQuestion.selectCount}`
                : `Select ${currentQuestion.selectCount}`}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {examMode === 'exam' && (
            <span className="mono" style={{ fontSize: 13, fontWeight: 600 }}>
              <Clock size={13} style={{ verticalAlign: 'middle' }} /> {formatTimer(secondsLeft)}
            </span>
          )}
          <button
            type="button"
            className="btn"
            onClick={onToggleSimLang}
            style={{ padding: '4px 10px', fontSize: 12 }}
          >
            {simLang === 'pt' ? 'Switch to EN' : 'Mudar para PT'}
          </button>
          <button
            type="button"
            className={`btn ${flags[currentQuestion.id] ? 'btn-primary' : ''}`}
            onClick={() =>
              setFlags((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }))
            }
            style={{ padding: '4px 10px', fontSize: 12 }}
          >
            <Flag size={13} /> Flag
          </button>
        </div>
      </div>

      {currentScenario && (
        <div
          className="card"
          style={{
            marginBottom: 16,
            background: 'var(--bg-canvas)',
            borderLeft: '3px solid var(--accent-slate)',
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-slate)' }}>
            {currentScenario.title[simLang]}
          </div>
          <p style={{ fontSize: 13.5, margin: '6px 0 0', color: 'var(--ink-secondary)' }}>
            {currentScenario.context[simLang]}
          </p>
        </div>
      )}

      <div className="card-elevated">
        <p style={{ fontSize: 16.5, fontWeight: 500, marginTop: 0, marginBottom: 16 }}>
          {currentQuestion.prompt[simLang]}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {currentQuestion.options.map((opt) => {
            const isSelected = picked.includes(opt.id);
            let border = isSelected ? '2px solid var(--brand-clay)' : '1px solid var(--border-strong)';
            let bg = isSelected ? 'var(--brand-clay-soft)' : 'var(--bg-surface)';

            if (isRevealed) {
              if (opt.isCorrect) {
                border = '2px solid var(--accent-olive)';
                bg = 'var(--accent-olive-soft)';
              } else if (isSelected) {
                border = '2px solid var(--accent-danger)';
                bg = 'var(--accent-danger-soft)';
              }
            }

            return (
              <div
                key={opt.id}
                onClick={() => toggleOption(currentQuestion, opt.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') toggleOption(currentQuestion, opt.id);
                }}
                style={{
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-sm)',
                  border,
                  background: bg,
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 14 }}>{opt[simLang]}</span>
                  {isRevealed && opt.isCorrect && <CheckCircle2 size={16} color="var(--accent-olive)" />}
                  {isRevealed && isSelected && !opt.isCorrect && (
                    <XCircle size={16} color="var(--accent-danger)" />
                  )}
                </div>
                {isRevealed && (
                  <div style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                    {opt.rationale[simLang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {isRevealed && (
          <div
            style={{
              marginTop: 16,
              padding: 12,
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-canvas)',
              fontSize: 12.5,
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <span>
              <strong>Fonte:</strong>{' '}
              <a href={currentQuestion.officialSource.url} target="_blank" rel="noreferrer">
                {currentQuestion.officialSource.title}
              </a>
            </span>
            {currentQuestion.lessonId && (
              <Link to={`/lesson/${currentQuestion.lessonId}`}>Revisar lição correspondente →</Link>
            )}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 20,
            paddingTop: 14,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <button
            type="button"
            className="btn"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          >
            Anterior
          </button>

          <div style={{ display: 'flex', gap: 8 }}>
            {examMode === 'practice' && !isRevealed && (
              <button
                type="button"
                className="btn btn-primary"
                disabled={picked.length === 0}
                onClick={() => setRevealed((prev) => ({ ...prev, [currentQuestion.id]: true }))}
              >
                <ShieldAlert size={15} /> Verificar Resposta
              </button>
            )}

            {currentIdx < sessionQuestions.length - 1 ? (
              <button
                type="button"
                className="btn"
                onClick={() => setCurrentIdx((i) => i + 1)}
              >
                Próxima
              </button>
            ) : (
              <button type="button" className="btn btn-olive" onClick={finishExam}>
                Finalizar & Calcular Nota
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

