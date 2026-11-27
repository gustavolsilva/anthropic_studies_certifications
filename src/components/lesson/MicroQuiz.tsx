import React, { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { MicroQuizItem } from '../../types/certification';

interface MicroQuizProps {
  lessonId: string;
  items: MicroQuizItem[];
  onCompleteScore: (lessonId: string, scorePct: number) => void;
}

export const MicroQuiz: React.FC<MicroQuizProps> = ({ lessonId, items, onCompleteScore }) => {
  const [selected, setSelected] = useState<Record<string, number>>({});

  const handlePick = (itemId: string, idx: number) => {
    const next = { ...selected, [itemId]: idx };
    setSelected(next);

    if (Object.keys(next).length === items.length) {
      const correct = items.filter((it) => next[it.id] === it.correctIndex).length;
      const pct = Math.round((correct / items.length) * 100);
      onCompleteScore(lessonId, pct);
    }
  };

  return (
    <section className="card" style={{ marginTop: 28 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <span className="badge badge-clay">Recuperação Ativa (/teach)</span>
          <h3 style={{ margin: '6px 0 0', fontSize: 19 }}>Verificação Imediata</h3>
        </div>
        <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
          {Object.keys(selected).length}/{items.length} respondidas
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {items.map((item, qIdx) => {
          const picked = selected[item.id];
          const answered = picked !== undefined;
          const isCorrect = picked === item.correctIndex;

          return (
            <div
              key={item.id}
              style={{
                paddingTop: qIdx > 0 ? 16 : 0,
                borderTop: qIdx > 0 ? '1px solid var(--border-subtle)' : 'none',
              }}
            >
              <p style={{ fontWeight: 600, margin: '0 0 10px' }}>
                {qIdx + 1}. {item.prompt}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {item.options.map((opt, idx) => {
                  const isThisPicked = picked === idx;
                  const isRightOpt = idx === item.correctIndex;

                  let border = '1px solid var(--border-strong)';
                  let bg = 'var(--bg-surface)';
                  if (answered) {
                    if (isRightOpt) {
                      border = '1px solid var(--accent-olive)';
                      bg = 'var(--accent-olive-soft)';
                    } else if (isThisPicked) {
                      border = '1px solid var(--accent-danger)';
                      bg = 'var(--accent-danger-soft)';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handlePick(item.id, idx)}
                      style={{
                        textAlign: 'left',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        border,
                        background: bg,
                        color: 'var(--ink-primary)',
                        cursor: 'pointer',
                        fontSize: 13.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <span>{opt}</span>
                      {answered && isRightOpt && <CheckCircle2 size={16} color="var(--accent-olive)" />}
                      {answered && isThisPicked && !isRightOpt && (
                        <XCircle size={16} color="var(--accent-danger)" />
                      )}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div
                  style={{
                    marginTop: 10,
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: isCorrect ? 'var(--accent-olive-soft)' : 'var(--accent-warn-soft)',
                    fontSize: 13,
                  }}
                >
                  <strong>{isCorrect ? 'Correto:' : 'Revisão:'}</strong> {item.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

