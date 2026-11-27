# Anthropic Certification Prep Portal

Portal completo de preparação para as **certificações oficiais da Anthropic** (Pearson VUE / Anthropic Partner Academy), construído em **React + Vite + TypeScript** com identidade visual **Anthropic × Skilljar** (Ivory Light & Carbon Dark) e metodologia pedagógica `/teach` focada em retenção de longo prazo (*storage strength*).

---

## Certificações Cobertas (Blueprint v1.1 — 07/12/2026)

| Ordem | Código | Certificação | Questões / Tempo | Corte | Banco Atual |
| :---: | :--- | :--- | :--- | :---: | :---: |
| 1 | **CCAO-F** | Claude Certified Associate – Foundations (`v1.1`) | 70 (60 pontuadas) · 120 min | 720/1000 | 6 lições · 15 questões |
| 2 | **CCDV-F** | Claude Certified Developer – Foundations (`v1.1`) | 70 (60 pontuadas) · 120 min | 720/1000 | 4 lições · 10 questões |
| 3 | **CCAR-F** | Claude Certified Architect – Foundations | 60 (6 cenários oficiais) · 120 min | 720/1000 | 5 lições · 12 questões |
| 4 | **CCDV-P** | Claude Certified Developer – Professional | 70 (60 pontuadas) · 120 min | 720/1000 | 1 lição · 5 questões |
| 5 | **CCAR-P** | Claude Certified Architect – Professional (`v1.1`) | 70 (60 pontuadas) · 120 min | 720/1000 | 1 lição · 4 questões |

> **Nota sobre Elegibilidade:** Os cursos da [Anthropic Academy](https://academy.claude.com) (`anthropic.skilljar.com`) são gratuitos e abertos ao público. Os exames supervisionados da Pearson VUE exigem vínculo com uma organização membro da **Claude Partner Network**.

---

## Funcionalidades Principais

- **Track Hub & Prontidão Pearson VUE:** Acompanhamento de pontuação escalada (`100–1000`, corte `720`, meta `850`), progresso por domínio ponderado e backup/restauração em JSON.
- **Lesson Player (Tufte × Skilljar):** Lições objetivas mapeadas por *Task Statement*, blocos de código copiáveis, quadros *Armadilha de Prova vs. Padrão Oficial* e micro-quizzes de recuperação ativa.
- **Simulador Bilíngue (PT ↔ EN):** Alternância instantânea entre Português e Inglês no meio da prova, modo Treino Guiado e modo Exame Cronometrado (120 min), embaralhamento de opções, *Flags* e relatório por domínio.
- **Revisão Espaçada (SRS) & Caderno de Erros:** Sistema Leitner de 5 caixas (`1 → 3 → 7 → 14 → 30 dias`) e captura automática de questões erradas/marcadas no simulador.
- **Playbooks Hands-On, Academy Mapper & Reference Vault:** Snippets canônicos (`stop_reason`, MCP `isError`, `CLAUDE.md`, Agent SDK hooks), checklist dos cursos gratuitos da Anthropic Academy, glossário pesquisável e matriz imprimível (`@media print`).

---

## Estrutura do Projeto

```text
anthropic_studies_certifications/
├── docs/                       # Documentação pedagógica (/teach)
│   ├── MISSION.md              # Missão, metas e escopo de certificação
│   ├── NOTES.md                # Preferências de estudo e regras de qualidade
│   ├── RESOURCES.md            # Fontes primárias oficiais da Anthropic
│   └── learning-records/       # Registros evolutivos (ADRs de aprendizagem)
├── src/
│   ├── components/             # Topbar, SkilljarSidebar e MicroQuiz
│   ├── data/                   # Trilhas, lições, cenários, questões, flashcards e glossário
│   ├── pages/                  # HomePage, LessonPage, SimulatorPage, SrsPage, PlaybooksPage, AcademyPage, VaultPage
│   ├── store/                  # Hook useStudyStore (persistência localStorage + backup JSON)
│   ├── styles/                 # Design tokens Anthropic (Ivory/Carbon), layout Skilljar e print.css
│   └── types/                  # Tipagem TypeScript estrita (certification.ts)
├── .github/workflows/deploy.yml # Deploy automático no GitHub Pages
├── vercel.json                 # Configuração de deploy na Vercel
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Como Executar Localmente

### Com Node.js (20+)
```bash
npm install
npm run dev
```

### Com Docker (sem Node instalado no host)
```bash
# Build de produção (TypeScript + Vite)
docker run --rm -v "$(pwd)":/app -w /app node:22-alpine npm run build

# Preview local em http://localhost:4173
docker run --rm -p 4173:4173 -v "$(pwd)":/app -w /app node:22-alpine npm run preview -- --host 0.0.0.0
```

---

## Deploy

- **Vercel:** Conecte o repositório; o arquivo `vercel.json` já define `npm run build` e saída em `dist/`.
- **GitHub Pages:** Todo push na branch `main` aciona `.github/workflows/deploy.yml`, que compila e publica `dist/` automaticamente (usando `HashRouter` + `base: './'`).

