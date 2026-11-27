/**
 * @file Spaced Repetition (Leitner 5-box) flashcard deck and automatic Error Notebook
 * populated from missed or flagged simulator questions.
 */
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Eye, RotateCcw, ThumbsDown, ThumbsUp } from 'lucide-react';
import { ALL_QUESTIONS, getFlashcardsByTrack, getTrackById } from '../data';
import { ErrorNoteEntry, Lang, SrsCardProgress, TrackId } from '../types/certification';

interface SrsPageProps {
  activeTrackId: TrackId;
  simLang: Lang;
  srsProgress: Record<string, SrsCardProgress>;
  errorNotebook: Record<string, ErrorNoteEntry>;
  onReviewFlashcard: (cardId: string, remembered: boolean) => void;
  onToggleErrorMastered: (questionId: string) => void;
}

export const SrsPage: React.FC<SrsPageProps> = ({
  activeTrackId,
  simLang,
  srsProgress,
  errorNotebook,
  onReviewFlashcard,
  onToggleErrorMastered,
}) => {
  const track = getTrackById(activeTrackId);
  const cards = useMemo(() => getFlashcardsByTrack(activeTrackId), [activeTrackId]);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const trackErrors = Object.values(errorNotebook).filter((e) => e.trackId === activeTrackId);
  const currentCard = cards[cardIdx % Math.max(1, cards.length)];
  const currentProg = currentCard ? srsProgress[currentCard.id] : undefined;

  const handleGrade = (remembered: boolean) => {
    if (!currentCard) return;
    onReviewFlashcard(currentCard.id, remembered);
    setFlipped(false);
    setCardIdx((i) => (i + 1) % cards.length);
  };

  return (
    <div className="container-wide">
      <div style={{ marginBottom: 22 }}>
        <span className="badge badge-clay">Storage Strength (/teach)</span>
        <h1 style={{ fontSize: 28, margin: '8px 0 4px' }}>
          Revisão Espaçada (SRS) & Caderno de Erros — {track.code}
        </h1>
        <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>
          Sistema Leitner (1 → 3 → 7 → 14 → 30 dias) para fixar arquitetura, limites e armadilhas de prova.
        </p>
      </div>

      <div className="grid-2">
        <section className="card-elevated">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ fontSize: 20, margin: 0 }}>Flashcards de Alta Frequência</h2>
            {currentCard && (
              <span className="badge badge-slate">
                Box {currentProg?.box ?? 1}/5 · {currentCard.tag}
              </span>
            )}
          </div>

          {currentCard ? (
            <>
              <div
                className="card"
                style={{
                  minHeight: 190,
                  background: 'var(--bg-canvas)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
                onClick={() => setFlipped((f) => !f)}
              >
                <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginBottom: 8, fontWeight: 600 }}>
                  {flipped ? 'RESPOSTA OFICIAL' : 'PERGUNTA (CLIQUE PARA VIRAR)'}
                </div>
                <div style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.5 }}>
                  {flipped ? currentCard.back[simLang] : currentCard.front[simLang]}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 14 }}>
                {!flipped ? (
                  <button type="button" className="btn btn-primary" onClick={() => setFlipped(true)}>
                    <Eye size={15} /> Mostrar Resposta
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="button" className="btn" onClick={() => handleGrade(false)}>
                      <ThumbsDown size={15} /> Esqueci (Box 1)
                    </button>
                    <button type="button" className="btn btn-olive" onClick={() => handleGrade(true)}>
                      <ThumbsUp size={15} /> Lembrei (Avançar Box)
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setFlipped(false);
                    setCardIdx((i) => (i + 1) % cards.length);
                  }}
                >
                  <RotateCcw size={14} /> Próximo ({(cardIdx % cards.length) + 1}/{cards.length})
                </button>
              </div>
            </>
          ) : (
            <p style={{ color: 'var(--ink-muted)' }}>Nenhum flashcard disponível para esta trilha.</p>
          )}
        </section>

        <section className="card">
          <h2 style={{ fontSize: 20, marginBottom: 12 }}>
            Caderno de Erros & Bandeiras ({trackErrors.length})
          </h2>

          {trackErrors.length === 0 ? (
            <p style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>
              Nenhuma questão errada ou marcada com Flag nesta trilha ainda. Complete um simulado para
              alimentar seu caderno automaticamente.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {trackErrors.map((err) => {
                const q = ALL_QUESTIONS.find((item) => item.id === err.questionId);
                if (!q) return null;
                return (
                  <div
                    key={err.questionId}
                    style={{
                      padding: 12,
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-canvas)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                      <span className="badge badge-danger">
                        Erros: {err.wrongCount} {err.flagged ? '· Flag' : ''}
                      </span>
                      <button
                        type="button"
                        className={`btn ${err.mastered ? 'btn-olive' : ''}`}
                        style={{ padding: '3px 9px', fontSize: 11.5 }}
                        onClick={() => onToggleErrorMastered(err.questionId)}
                      >
                        <CheckCircle2 size={13} />
                        {err.mastered ? 'Dominado' : 'Marcar Dominado'}
                      </button>
                    </div>
                    <p style={{ fontSize: 13, margin: '4px 0 8px' }}>{q.prompt[simLang]}</p>
                    {q.lessonId && (
                      <Link to={`/lesson/${q.lessonId}`} style={{ fontSize: 12 }}>
                        Abrir lição de reforço →
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

