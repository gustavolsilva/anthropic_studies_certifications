import React, { useState } from 'react';
import { ExternalLink, Printer, Search } from 'lucide-react';
import { GLOSSARY_TERMS, TRACKS } from '../data';

export const VaultPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'glossary' | 'matrix'>('glossary');

  const filteredTerms = GLOSSARY_TERMS.filter(
    (t) =>
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.definition.toLowerCase().includes(query.toLowerCase()) ||
      t.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="container-wide">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <span className="badge badge-clay">Imprimível · Referência Rápida</span>
          <h1 style={{ fontSize: 28, margin: '8px 0 4px' }}>
            Reference Vault: Glossário Oficial & Matriz v1.1
          </h1>
        </div>

        <div className="no-print" style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className={`btn ${tab === 'glossary' ? 'btn-primary' : ''}`}
            onClick={() => setTab('glossary')}
          >
            Glossário ({GLOSSARY_TERMS.length})
          </button>
          <button
            type="button"
            className={`btn ${tab === 'matrix' ? 'btn-primary' : ''}`}
            onClick={() => setTab('matrix')}
          >
            Matriz de Blueprints
          </button>
          <button type="button" className="btn" onClick={() => window.print()}>
            <Printer size={15} /> Imprimir / PDF
          </button>
        </div>
      </div>

      {tab === 'glossary' ? (
        <>
          <div className="no-print" style={{ marginBottom: 16, position: 'relative', maxWidth: 420 }}>
            <Search
              size={15}
              style={{ position: 'absolute', left: 12, top: 11, color: 'var(--ink-muted)' }}
            />
            <input
              type="text"
              className="input"
              placeholder="Filtrar termos (ex.: stop_reason, isError, CLAUDE.md)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ width: '100%', paddingLeft: 34 }}
            />
          </div>

          <div className="grid-2">
            {filteredTerms.map((item) => (
              <div key={item.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span className="badge badge-slate">{item.category}</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {item.tracks.map((tr) => (
                      <span key={tr} className="badge badge-neutral">
                        {tr.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 style={{ fontSize: 18, margin: '10px 0 6px' }}>{item.term}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: '0 0 8px' }}>
                  {item.definition}
                </p>
                <div
                  style={{
                    fontSize: 12.5,
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--accent-warn-soft)',
                    marginBottom: 8,
                  }}
                >
                  <strong>Dica de Prova:</strong> {item.examTip}
                </div>
                <a href={item.sourceUrl} target="_blank" rel="noreferrer" style={{ fontSize: 12 }}>
                  Fonte Oficial <ExternalLink size={11} style={{ verticalAlign: 'middle' }} />
                </a>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {TRACKS.map((track) => (
            <section key={track.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ fontSize: 20, margin: 0 }}>
                  {track.code} — {track.name}
                </h2>
                <span className="badge badge-clay">
                  {track.blueprintVersion} · {track.questionCount}Q · {track.durationMinutes}m · Corte{' '}
                  {track.passingScore}
                </span>
              </div>
              <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {track.domains.map((d) => (
                  <div
                    key={d.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '6px 10px',
                      background: 'var(--bg-canvas)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 13,
                    }}
                  >
                    <span>
                      <strong>D{d.number}.</strong> {d.title.pt} ({d.title.en})
                    </span>
                    <strong>{d.weight}%</strong>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

