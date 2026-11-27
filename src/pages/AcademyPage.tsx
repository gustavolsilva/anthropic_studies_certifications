import React from 'react';
import { CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { ACADEMY_COURSES } from '../data';

interface AcademyPageProps {
  completedCourses: string[];
  onToggleCourse: (courseId: string) => void;
}

export const AcademyPage: React.FC<AcademyPageProps> = ({
  completedCourses,
  onToggleCourse,
}) => {
  return (
    <div className="container-wide">
      <div style={{ marginBottom: 22 }}>
        <span className="badge badge-olive">100% Gratuito · Certificados de Conclusão</span>
        <h1 style={{ fontSize: 28, margin: '8px 0 6px' }}>
          Anthropic Academy Mapper (Skilljar / academy.claude.com)
        </h1>
        <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>
          Cursos oficiais gratuitos da própria Anthropic mapeados diretamente aos domínios das provas
          supervisionadas da Pearson VUE.
        </p>
      </div>

      <div className="grid-auto">
        {ACADEMY_COURSES.map((course) => {
          const isDone = completedCourses.includes(course.id);
          return (
            <div
              key={course.id}
              className="card"
              style={{
                borderColor: isDone ? 'var(--accent-olive)' : 'var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span className="badge badge-slate">{course.category}</span>
                  <span className="badge badge-neutral">{course.duration}</span>
                </div>
                <h3 style={{ fontSize: 17, margin: '10px 0 6px' }}>{course.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--ink-secondary)', margin: '0 0 10px' }}>
                  {course.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {course.mappedDomains.map((m) => (
                    <span key={m} className="badge badge-clay">
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  className={`btn ${isDone ? 'btn-olive' : ''}`}
                  onClick={() => onToggleCourse(course.id)}
                >
                  {isDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                  <span>{isDone ? 'Concluído' : 'Marcar concluído'}</span>
                </button>
                <a href={course.url} target="_blank" rel="noreferrer" style={{ fontSize: 12.5 }}>
                  Abrir curso <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

