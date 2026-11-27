import React, { useState } from 'react';
import { Copy, ExternalLink } from 'lucide-react';
import { PLAYBOOKS } from '../data';

export const PlaybooksPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const categories = ['all', 'Messages API', 'Agent SDK', 'MCP Server', 'Claude Code'];
  const visible =
    filter === 'all' ? PLAYBOOKS : PLAYBOOKS.filter((p) => p.category === filter);

  return (
    <div className="container-wide">
      <div style={{ marginBottom: 20 }}>
        <span className="badge badge-slate">Hands-On Reference</span>
        <h1 style={{ fontSize: 28, margin: '8px 0 6px' }}>
          Playbooks Canônicos: API, Agent SDK, MCP & Claude Code
        </h1>
        <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>
          Padrões de código exatos cobrados nas provas Developer e Architect.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`btn ${filter === cat ? 'btn-primary' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'all' ? 'Todos' : cat}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {visible.map((pb) => (
          <section key={pb.id} className="card-elevated">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="badge badge-clay">{pb.category}</span>
                {pb.trackIds.map((t) => (
                  <span key={t} className="badge badge-neutral">
                    {t.toUpperCase()}
                  </span>
                ))}
              </div>
              <a href={pb.sourceUrl} target="_blank" rel="noreferrer" style={{ fontSize: 12.5 }}>
                Documentação Oficial <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
              </a>
            </div>

            <h2 style={{ fontSize: 21, margin: '10px 0 6px' }}>{pb.title}</h2>
            <p style={{ fontSize: 14, color: 'var(--ink-secondary)', marginBottom: 12 }}>{pb.summary}</p>

            <div className="code-block">
              <div className="code-block-header">
                <span>{pb.language}</span>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(pb.code)}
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
                <code>{pb.code}</code>
              </pre>
            </div>

            <ul style={{ margin: '10px 0 0', paddingLeft: 20, fontSize: 13.5 }}>
              {pb.checklist.map((item, idx) => (
                <li key={idx} style={{ marginBottom: 4 }}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
};

