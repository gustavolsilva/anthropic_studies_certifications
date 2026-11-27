/**
 * @file Tufte × Skilljar lesson player rendering key takeaways, prose sections,
 * copyable code blocks, Exam Trap vs. Official Pattern comparisons, and active-recall MicroQuiz.
 */
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import { ALL_LESSONS, getLessonsByTrack, getTrackById } from '../data';
import { MicroQuiz } from '../components/lesson/MicroQuiz';

interface LessonPageProps {
  completedLessons: string[];
  onToggleLessonComplete: (lessonId: string) => void;
  onSaveMicroQuizScore: (lessonId: string, scorePct: number) => void;
}

export const LessonPage: React.FC<LessonPageProps> = ({
  completedLessons,
  onToggleLessonComplete,
  onSaveMicroQuizScore,
}) => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const lesson = ALL_LESSONS.find((l) => l.id === lessonId) ?? ALL_LESSONS[0];
  const track = getTrackById(lesson.trackId);
  const domain = track.domains.find((d) => d.id === lesson.domainId);
  const trackLessons = getLessonsByTrack(lesson.trackId);
  const idx = trackLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = idx > 0 ? trackLessons[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < trackLessons.length - 1 ? trackLessons[idx + 1] : null;
  const isDone = completedLessons.includes(lesson.id);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
  };

  return (
    <article className="container-reading">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          marginBottom: 16,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-clay">{track.code}</span>
          {domain && (
            <span className="badge badge-slate">
              Domínio {domain.number} · {domain.weight}%
            </span>
          )}
          <span className="badge badge-neutral">Task {lesson.taskCode}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--ink-muted)' }}>
            <Clock size={13} /> {lesson.durationMinutes} min
          </span>
        </div>

        <button
          type="button"
          className={`btn ${isDone ? 'btn-olive' : 'btn-primary'}`}
          onClick={() => onToggleLessonComplete(lesson.id)}
        >
          <CheckCircle2 size={15} />
          <span>{isDone ? 'Lição Concluída' : 'Marcar como Concluída'}</span>
        </button>
      </div>

      <header style={{ marginBottom: 24 }}>
        <div className="mono" style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 6 }}>
          LIÇÃO {lesson.number}
        </div>
        <h1 style={{ fontSize: 32, lineHeight: 1.2, marginBottom: 10 }}>{lesson.title}</h1>
        <p style={{ fontSize: 16.5, color: 'var(--ink-secondary)', margin: 0 }}>{lesson.subtitle}</p>
      </header>

      <section
        className="card"
        style={{
          borderLeft: '4px solid var(--brand-clay)',
          marginBottom: 24,
          background: 'var(--bg-surface)',
        }}
      >
        <h3 style={{ fontSize: 16, marginBottom: 8 }}>Pontos-Chave para a Prova</h3>
        <ul style={{ margin: 0, paddingLeft: 20 }}>
          {lesson.keyTakeaways.map((item, i) => (
            <li key={i} style={{ marginBottom: 6, fontSize: 14 }}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {lesson.sections.map((sec, i) => (
        <section key={i} style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>{sec.heading}</h2>
          {sec.body.map((p, j) => (
            <p key={j} style={{ fontSize: 15.5, color: 'var(--ink-secondary)', marginBottom: 12 }}>
              {p}
            </p>
          ))}
          {sec.bullets && (
            <ul style={{ paddingLeft: 20, margin: '8px 0' }}>
              {sec.bullets.map((b, k) => (
                <li key={k} style={{ marginBottom: 6, fontSize: 14.5 }}>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {lesson.codeExamples?.map((ex, i) => (
        <div key={i} className="code-block">
          <div className="code-block-header">
            <span>
              {ex.title} ({ex.language})
            </span>
            <button
              type="button"
              onClick={() => handleCopy(ex.code)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#faf9f5',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 11.5,
              }}
            >
              <Copy size={13} /> Copiar
            </button>
          </div>
          <pre>
            <code>{ex.code}</code>
          </pre>
        </div>
      ))}

      {lesson.examTraps.map((trap, i) => (
        <section
          key={i}
          className="card"
          style={{
            marginTop: 22,
            borderColor: 'var(--accent-warn)',
            background: 'var(--accent-warn-soft)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
            <AlertTriangle size={16} color="var(--accent-warn)" />
            <span>Armadilha de Prova vs. Arquitetura Correta</span>
          </div>
          <div style={{ fontWeight: 600, marginTop: 8, fontSize: 14.5 }}>{trap.trapTitle}</div>
          <div className="grid-2" style={{ marginTop: 10 }}>
            <div style={{ fontSize: 13 }}>
              <strong style={{ color: 'var(--accent-danger)' }}>Suposição Errada:</strong>{' '}
              {trap.wrongAssumption}
            </div>
            <div style={{ fontSize: 13 }}>
              <strong style={{ color: 'var(--accent-olive)' }}>Padrão Oficial:</strong>{' '}
              {trap.correctArchitecture}
            </div>
          </div>
        </section>
      ))}

      <MicroQuiz
        lessonId={lesson.id}
        items={lesson.microQuiz}
        onCompleteScore={onSaveMicroQuizScore}
      />

      <section className="card" style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontSize: 13 }}>
          <strong>Fonte Primária Oficial:</strong>{' '}
          <a href={lesson.officialSource.url} target="_blank" rel="noreferrer">
            {lesson.officialSource.title}{' '}
            <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
          </a>
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <MessageSquare size={15} />
          <span>
            Ficou alguma dúvida de cenário ou pegadinha? Traga a questão para o chat `/teach` para
            aprofundarmos e registrarmos no seu <em>learning record</em>.
          </span>
        </div>
      </section>

      <footer
        className="no-print"
        style={{
          marginTop: 28,
          paddingTop: 18,
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        {prevLesson ? (
          <Link to={`/lesson/${prevLesson.id}`} className="btn">
            <ArrowLeft size={15} />
            <span>Anterior: {prevLesson.number}</span>
          </Link>
        ) : (
          <span />
        )}

        {nextLesson ? (
          <Link to={`/lesson/${nextLesson.id}`} className="btn btn-primary">
            <span>Próxima: {nextLesson.number}</span>
            <ArrowRight size={15} />
          </Link>
        ) : (
          <Link to="/simulator" className="btn btn-primary">
            <span>Ir para Simulador {track.code}</span>
            <ArrowRight size={15} />
          </Link>
        )}
      </footer>
    </article>
  );
};

