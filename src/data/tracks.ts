import { Track } from '../types/certification';

export const TRACKS: Track[] = [
  {
    id: 'ccao-f',
    code: 'CCAO-F',
    name: 'Claude Certified Associate – Foundations',
    level: 'Foundations',
    role: 'Consultants, PMs, Delivery Leads & Knowledge Workers',
    order: 1,
    blueprintVersion: 'v1.1',
    effectiveDate: '2026-12-07',
    questionCount: 70,
    scoredCount: 60,
    durationMinutes: 120,
    passingScore: 720,
    targetScore: 850,
    feeUsd: 99,
    partnerRequired: true,
    summary:
      'Valida julgamento prático de negócios e produtividade com Claude: avaliação de saídas, desenho de fluxos humano-IA, seleção de recursos/modelos e governança corporativa.',
    blueprintNote:
      'Blueprint v1.1 (07/12/2026) consolida de 7 para 6 domínios e padroniza 70 questões (60 pontuadas + 10 experimentais). Não exige código ou API.',
    domains: [
      {
        id: 'ccao-d1',
        trackId: 'ccao-f',
        number: 1,
        title: {
          pt: 'Avaliação de Saídas e Controle de Qualidade',
          en: 'Output Evaluation and Quality Control',
        },
        weight: 20,
        description:
          'Detecção de alucinações, verificação factual contra fontes autoritativas, avaliação de completude e gatilhos de revisão humana (HITL).',
        taskStatements: [
          {
            id: 'ccao-1-1',
            code: '1.1',
            title: {
              pt: 'Detectar alucinações e inconsistências factuais contra fontes primárias',
              en: 'Detect hallucinations and factual inconsistencies against authoritative sources',
            },
            summary: 'Estabelecer protocolos de checagem cruzada em resumos, análises jurídicas e sínteses executivas.',
          },
          {
            id: 'ccao-1-2',
            code: '1.2',
            title: {
              pt: 'Definir critérios de qualidade e gatilhos de escalação Human-in-the-Loop (HITL)',
              en: 'Define quality criteria and Human-in-the-Loop (HITL) escalation triggers',
            },
            summary: 'Classificar tarefas por risco e estabelecer pontos obrigatórios de aprovação humana.',
          },
        ],
      },
      {
        id: 'ccao-d2',
        trackId: 'ccao-f',
        number: 2,
        title: {
          pt: 'Desenho e Integração de Fluxos de Trabalho',
          en: 'Workflow Design and Integration',
        },
        weight: 18,
        description:
          'Mapeamento ponta a ponta (entrada → prompt → validação → execução), desenho de workflows humano-IA repetíveis e métricas de eficiência.',
        taskStatements: [
          {
            id: 'ccao-2-1',
            code: '2.1',
            title: {
              pt: 'Decompor processos organizacionais em etapas humano-IA auditáveis',
              en: 'Decompose organizational processes into auditable human-AI stages',
            },
            summary: 'Evitar prompts monolíticos quebrando processos em etapas com checkpoints intermediários.',
          },
          {
            id: 'ccao-2-2',
            code: '2.2',
            title: {
              pt: 'Padronizar templates repetíveis e medir ganhos reais de qualidade e tempo',
              en: 'Standardize repeatable templates and measure real quality and time gains',
            },
            summary: 'Avaliar ROI considerando tempo de revisão e taxa de retrabalho, não apenas velocidade de geração.',
          },
        ],
      },
      {
        id: 'ccao-d3',
        trackId: 'ccao-f',
        number: 3,
        title: {
          pt: 'Governança, Risco e Uso Responsável',
          en: 'Governance, Risk, and Responsible Use',
        },
        weight: 17,
        description:
          'Privacidade de dados, tratamento de instruções não confiáveis, mitigação de viés e conformidade com políticas corporativas.',
        taskStatements: [
          {
            id: 'ccao-3-1',
            code: '3.1',
            title: {
              pt: 'Proteger dados sensíveis e aplicar fronteiras de confidencialidade',
              en: 'Protect sensitive data and enforce confidentiality boundaries',
            },
            summary: 'Identificar PII/dados regulados, escolher planos enterprise adequados e evitar vazamento de contexto.',
          },
          {
            id: 'ccao-3-2',
            code: '3.2',
            title: {
              pt: 'Mitigar vieses e identificar riscos de instruções não confiáveis em documentos',
              en: 'Mitigate bias and identify risks of untrusted instructions in documents',
            },
            summary: 'Reconhecer prompt injection indireta em arquivos externos e auditar classificações enviesadas.',
          },
        ],
      },
      {
        id: 'ccao-d4',
        trackId: 'ccao-f',
        number: 4,
        title: {
          pt: 'Definição de Tarefas e Engenharia de Prompt',
          en: 'Task Definition and Prompting',
        },
        weight: 15,
        description:
          'Decomposição de tarefas, especificação de audiência, restrições explícitas, exemplos (few-shot) e templates reutilizáveis.',
        taskStatements: [
          {
            id: 'ccao-4-1',
            code: '4.1',
            title: {
              pt: 'Estruturar prompts claros com audiência, formato e restrições positivas',
              en: 'Structure clear prompts with audience, format, and positive constraints',
            },
            summary: 'Substituir pedidos vagos por critérios explícitos, exemplos de referência e motivação das regras.',
          },
          {
            id: 'ccao-4-2',
            code: '4.2',
            title: {
              pt: 'Diagnosticar e refinar falhas de formato ou comportamento inesperado',
              en: 'Diagnose and refine format failures or unexpected model behavior',
            },
            summary: 'Aplicar testes de regressão simples antes de publicar prompts para equipes.',
          },
        ],
      },
      {
        id: 'ccao-d5',
        trackId: 'ccao-f',
        number: 5,
        title: {
          pt: 'Seleção de Recursos, Modelos e Contexto',
          en: 'Capability, Model, and Context Selection',
        },
        weight: 15,
        description:
          'Escolha estratégica entre Chat, Projects, Artifacts e Research; trade-offs entre Haiku, Sonnet e Opus.',
        taskStatements: [
          {
            id: 'ccao-5-1',
            code: '5.1',
            title: {
              pt: 'Selecionar a interface certa: Chat avulso, Claude Projects, Artifacts ou Research',
              en: 'Select the right interface: Standard Chat, Claude Projects, Artifacts, or Research',
            },
            summary: 'Saber quando migrar de uma conversa pontual para um Project com base de conhecimento fixa ou Artifact iterativo.',
          },
          {
            id: 'ccao-5-2',
            code: '5.2',
            title: {
              pt: 'Balancear velocidade, custo e profundidade entre Haiku, Sonnet e Opus',
              en: 'Balance speed, cost, and capability across Haiku, Sonnet, and Opus',
            },
            summary: 'Mapear tarefas rotineiras/triagem para Haiku, trabalho cotidiano para Sonnet e raciocínio complexo para Opus.',
          },
        ],
      },
      {
        id: 'ccao-d6',
        trackId: 'ccao-f',
        number: 6,
        title: {
          pt: 'Configuração e Gestão de Conhecimento',
          en: 'Configuration and Knowledge Management',
        },
        weight: 15,
        description:
          'Instruções customizadas, curadoria e versionamento de arquivos em Projects e permissões de workspace.',
        taskStatements: [
          {
            id: 'ccao-6-1',
            code: '6.1',
            title: {
              pt: 'Curar, versionar e manter arquivos de conhecimento em Claude Projects',
              en: 'Curate, version, and maintain knowledge files in Claude Projects',
            },
            summary: 'Evitar documentos obsoletos ou conflitantes no Project Knowledge e estruturar instruções customizadas.',
          },
          {
            id: 'ccao-6-2',
            code: '6.2',
            title: {
              pt: 'Gerenciar permissões de compartilhamento e padrões de equipe no workspace',
              en: 'Manage sharing permissions and team workspace standards',
            },
            summary: 'Aplicar princípio do menor privilégio ao compartilhar Projects e Artifacts.',
          },
        ],
      },
    ],
  },
  {
    id: 'ccdv-f',
    code: 'CCDV-F',
    name: 'Claude Certified Developer – Foundations',
    level: 'Foundations',
    role: 'Software Engineers & Application Developers',
    order: 2,
    blueprintVersion: 'v1.1',
    effectiveDate: '2026-12-07',
    questionCount: 70,
    scoredCount: 60,
    durationMinutes: 120,
    passingScore: 720,
    targetScore: 850,
    feeUsd: 125,
    partnerRequired: true,
    summary:
      'Valida implementação prática em código com Claude: Messages API, streaming, Prompt Caching, Claude Agent SDK, Tool Use, servidores MCP, Claude Code e segurança.',
    blueprintNote:
      'Blueprint v1.1 (07/12/2026) redistribui os pesos em 8 domínios equilibrados (24 objetivos) e amplia o peso de Eval, Claude Code e Agents.',
    domains: [
      {
        id: 'ccdv-d1',
        trackId: 'ccdv-f',
        number: 1,
        title: { pt: 'Aplicações e Integração', en: 'Applications and Integration' },
        weight: 20,
        description: 'Messages API, payloads, streaming SSE, rate limits (429/529), backoff e loops de controle.',
        taskStatements: [
          {
            id: 'ccdv-1-1',
            code: '1.1',
            title: { pt: 'Integrar Messages API com streaming e tratamento resiliente de erros HTTP', en: 'Integrate Messages API with streaming and resilient HTTP error handling' },
            summary: 'Gerenciar payloads, parâmetros de parada, backoff exponencial com jitter e timeouts.',
          },
        ],
      },
      {
        id: 'ccdv-d2',
        trackId: 'ccdv-f',
        number: 2,
        title: { pt: 'Agentes e Workflows', en: 'Agents and Workflows' },
        weight: 17,
        description: 'Claude Agent SDK (Python/TS), orquestração de loops de tool_use, decomposição e subagentes.',
        taskStatements: [
          {
            id: 'ccdv-2-1',
            code: '2.1',
            title: { pt: 'Orquestrar workflows agênticos com Claude Agent SDK e lifecycle hooks', en: 'Orchestrate agentic workflows with Claude Agent SDK and lifecycle hooks' },
            summary: 'Diferenciar loops manuais na Messages API vs. Agent SDK com PreToolUse/PostToolUse.',
          },
        ],
      },
      {
        id: 'ccdv-d3',
        trackId: 'ccdv-f',
        number: 3,
        title: { pt: 'Engenharia de Prompt e Contexto', en: 'Prompt and Context Engineering' },
        weight: 15,
        description: 'System prompts, tags XML semânticas, histórico multi-turn e blocos de Prompt Caching.',
        taskStatements: [
          {
            id: 'ccdv-3-1',
            code: '3.1',
            title: { pt: 'Estruturar system prompts, XML semântico e prefixos estáveis para caching', en: 'Structure system prompts, semantic XML, and stable prefixes for caching' },
            summary: 'Posicionar conteúdo estático antes de dinâmico para maximizar cache hits.',
          },
        ],
      },
      {
        id: 'ccdv-d4',
        trackId: 'ccdv-f',
        number: 4,
        title: { pt: 'Seleção de Modelos e Otimização', en: 'Model Selection and Optimization' },
        weight: 12,
        description: 'Trade-offs Haiku/Sonnet/Opus, contagem de tokens, Prompt Caching, Batch API e esforço.',
        taskStatements: [
          {
            id: 'ccdv-4-1',
            code: '4.1',
            title: { pt: 'Otimizar custo e latência com seleção de modelos, caching e Message Batches', en: 'Optimize cost and latency with model routing, caching, and Message Batches' },
            summary: 'Evitar invalidação acidental de cache por mutação de ferramentas ou troca de modelo.',
          },
        ],
      },
      {
        id: 'ccdv-d5',
        trackId: 'ccdv-f',
        number: 5,
        title: { pt: 'Avaliação, Testes e Debugging', en: 'Eval, Testing, and Debugging' },
        weight: 10,
        description: 'Pipelines sistemáticos de avaliação, detecção de regressão e análise de traces da API.',
        taskStatements: [
          {
            id: 'ccdv-5-1',
            code: '5.1',
            title: { pt: 'Construir pipelines de evals automatizados e diagnosticar falhas de trace', en: 'Build automated eval pipelines and diagnose API trace failures' },
            summary: 'Combinar evals determinísticos (code-based) com LLM-as-a-judge calibrado.',
          },
        ],
      },
      {
        id: 'ccdv-d6',
        trackId: 'ccdv-f',
        number: 6,
        title: { pt: 'Ferramentas e MCP', en: 'Tools and MCP' },
        weight: 10,
        description: 'JSON Schemas de ferramentas, blocos tool_use/tool_result, servidores e clientes MCP.',
        taskStatements: [
          {
            id: 'ccdv-6-1',
            code: '6.1',
            title: { pt: 'Expor ferramentas via JSON Schema estrito e servidores MCP', en: 'Expose tools via strict JSON Schema and MCP servers' },
            summary: 'Tratar ciclos tool_use → tool_result e configurar servidores MCP stdio/HTTP.',
          },
        ],
      },
      {
        id: 'ccdv-d7',
        trackId: 'ccdv-f',
        number: 7,
        title: { pt: 'Claude Code', en: 'Claude Code' },
        weight: 8,
        description: 'CLI nativo, arquivos CLAUDE.md, comandos customizados, /effort e automação dev.',
        taskStatements: [
          {
            id: 'ccdv-7-1',
            code: '7.1',
            title: { pt: 'Configurar Claude Code e manter higiene de contexto em repositórios', en: 'Configure Claude Code and maintain context hygiene in repositories' },
            summary: 'Usar CLAUDE.md enxuto, /compact, /clear e podar MCPs ociosos.',
          },
        ],
      },
      {
        id: 'ccdv-d8',
        trackId: 'ccdv-f',
        number: 8,
        title: { pt: 'Segurança e Safety', en: 'Security and Safety' },
        weight: 8,
        description: 'Guardrails, defesa contra prompt injection, gestão de API keys e Acceptable Use Policy.',
        taskStatements: [
          {
            id: 'ccdv-8-1',
            code: '8.1',
            title: { pt: 'Implementar controles de segurança contra prompt injection e vazamento de chaves', en: 'Implement security controls against prompt injection and credential leakage' },
            summary: 'Aplicar validação programática fora do modelo e isolamento de privilégios em tools.',
          },
        ],
      },
    ],
  },
  {
    id: 'ccar-f',
    code: 'CCAR-F',
    name: 'Claude Certified Architect – Foundations',
    level: 'Foundations',
    role: 'Solution Architects & Senior Engineers (6+ mos experience)',
    order: 3,
    blueprintVersion: 'v1.0',
    effectiveDate: '2026-01-01',
    questionCount: 60,
    scoredCount: 60,
    durationMinutes: 120,
    passingScore: 720,
    targetScore: 850,
    feeUsd: 125,
    partnerRequired: true,
    summary:
      'Avalia julgamento arquitetural baseado em 4 de 6 cenários oficiais de produção: orquestração agêntica, design determinístico de tools/MCP, Claude Code em escala e confiabilidade de contexto.',
    blueprintNote:
      '5 domínios oficiais com Task Statements explícitos ancorados nos 6 cenários de produção da Anthropic.',
    domains: [
      {
        id: 'ccar-d1',
        trackId: 'ccar-f',
        number: 1,
        title: { pt: 'Arquitetura Agêntica e Orquestração', en: 'Agentic Architecture & Orchestration' },
        weight: 27,
        description: 'Loops agênticos (stop_reason), padrão hub-and-spoke coordenador-subagente, Task tool, isolamento de contexto e HITL.',
        taskStatements: [
          {
            id: 'ccar-1-1',
            code: '1.1',
            title: { pt: 'Projetar loops agênticos usando stop_reason (tool_use vs end_turn)', en: 'Design agentic loops using stop_reason (tool_use vs end_turn)' },
            summary: 'Nunca encerrar loop por parsing de texto ou limite arbitrário como controle primário.',
          },
          {
            id: 'ccar-1-2',
            code: '1.2',
            title: { pt: 'Orquestrar sistemas multi-agente com padrão coordenador-subagente', en: 'Orchestrate multi-agent systems with coordinator-subagent patterns' },
            summary: 'Hub-and-spoke para decomposição, agregação e recuperação de falhas.',
          },
          {
            id: 'ccar-1-3',
            code: '1.3',
            title: { pt: 'Configurar invocação de subagentes, passagem explícita de contexto e Task tool', en: 'Configure subagent invocation, explicit context passing, and Task tool' },
            summary: 'Subagentes não herdam memória do pai automaticamente; allowedTools deve incluir "Task".',
          },
        ],
      },
      {
        id: 'ccar-d2',
        trackId: 'ccar-f',
        number: 2,
        title: { pt: 'Configuração e Workflows do Claude Code', en: 'Claude Code Configuration & Workflows' },
        weight: 20,
        description: 'Hierarquia de CLAUDE.md (user/project/directory), @imports, .claude/rules/, hooks, plan mode e CI/CD.',
        taskStatements: [
          {
            id: 'ccar-3-1',
            code: '3.1',
            title: { pt: 'Configurar CLAUDE.md com hierarquia, escopo e organização modular', en: 'Configure CLAUDE.md files with hierarchy, scoping, and modular organization' },
            summary: 'Diferenciar ~/.claude/CLAUDE.md (pessoal) de CLAUDE.md no Git (equipe) e @path imports.',
          },
          {
            id: 'ccar-3-2',
            code: '3.2',
            title: { pt: 'Integrar comandos customizados, hooks e plan mode em pipelines CI/CD', en: 'Integrate custom commands, hooks, and plan mode into CI/CD pipelines' },
            summary: 'Automatizar code reviews e edições multi-arquivo seguras sem regressões.',
          },
        ],
      },
      {
        id: 'ccar-d3',
        trackId: 'ccar-f',
        number: 3,
        title: { pt: 'Engenharia de Prompt e Saída Estruturada', en: 'Prompt Engineering & Structured Output' },
        weight: 20,
        description: 'Critérios explícitos REPORT/SKIP, prevenção de colapso de confiança, JSON Schema estrito e retry de validação.',
        taskStatements: [
          {
            id: 'ccar-4-1',
            code: '4.1',
            title: { pt: 'Projetar prompts com critérios explícitos para reduzir falsos positivos', en: 'Design prompts with explicit criteria to improve precision and reduce false positives' },
            summary: 'Usar critérios categóricos REPORT / SKIP em vez de termos vagos como "seja conservador".',
          },
          {
            id: 'ccar-4-2',
            code: '4.2',
            title: { pt: 'Garantir saída estruturada confiável com JSON Schema e loops de validação', en: 'Enforce reliable structured outputs with JSON Schema and validation loops' },
            summary: 'Combinar schema estrito, extended thinking quando necessário e fallback/retry tipado.',
          },
        ],
      },
      {
        id: 'ccar-d4',
        trackId: 'ccar-f',
        number: 4,
        title: { pt: 'Design de Ferramentas e Integração MCP', en: 'Tool Design & MCP Integration' },
        weight: 18,
        description: 'Descrições determinísticas sem sobreposição, limite de ferramentas ativas, flag isError e tool_choice.',
        taskStatements: [
          {
            id: 'ccar-2-1',
            code: '2.1',
            title: { pt: 'Projetar interfaces de ferramentas com descrições claras e fronteiras distintas', en: 'Design effective tool interfaces with clear descriptions and boundaries' },
            summary: 'Eliminar sobreposição funcional e evitar degradação por excesso de tools no contexto.',
          },
          {
            id: 'ccar-2-2',
            code: '2.2',
            title: { pt: 'Implementar respostas estruturadas de erro para ferramentas MCP (isError)', en: 'Implement structured error responses for MCP tools (isError)' },
            summary: 'Classificar erros (transient, validation, business, permission) para recuperação inteligente.',
          },
        ],
      },
      {
        id: 'ccar-d5',
        trackId: 'ccar-f',
        number: 5,
        title: { pt: 'Gestão de Contexto e Confiabilidade', en: 'Context Management & Reliability' },
        weight: 15,
        description: 'Armadilha da sumarização progressiva, Case Facts Block, poda de outputs verbosos de ferramentas e guardrails.',
        taskStatements: [
          {
            id: 'ccar-5-1',
            code: '5.1',
            title: { pt: 'Preservar informações críticas em interações longas (Case Facts Block)', en: 'Manage conversation context to preserve critical information across long interactions' },
            summary: 'Evitar que sumarização progressiva apague IDs, valores exatos, datas e percentuais.',
          },
          {
            id: 'ccar-5-2',
            code: '5.2',
            title: { pt: 'Podar retornos verbosos e prevenir efeito lost-in-the-middle', en: 'Prune verbose tool outputs and prevent lost-in-the-middle degradation' },
            summary: 'Filtrar campos irrelevantes de JSON antes da injeção no histórico e aplicar retries seguros.',
          },
        ],
      },
    ],
  },
  {
    id: 'ccdv-p',
    code: 'CCDV-P',
    name: 'Claude Certified Developer – Professional',
    level: 'Professional',
    role: 'Senior Production AI Engineers',
    order: 4,
    blueprintVersion: 'v1.0',
    effectiveDate: '2026-06-01',
    questionCount: 70,
    scoredCount: 60,
    durationMinutes: 120,
    passingScore: 720,
    targetScore: 850,
    feeUsd: 175,
    partnerRequired: true,
    summary:
      'Nível sênior de engenharia em produção: RAG híbrido em escala, execução durável e checkpointing, OpenTelemetry, LLM-as-a-Judge calibrado, guardrails fora do modelo e resposta a incidentes.',
    blueprintNote: '70 questões baseadas em cenários de falha em produção (60 pontuadas + 10 experimentais).',
    domains: [
      {
        id: 'ccdvp-d1',
        trackId: 'ccdv-p',
        number: 1,
        title: { pt: 'Integração em Produção, Confiabilidade e RAG', en: 'Production Integration, Reliability, and Knowledge Grounding' },
        weight: 20,
        description: 'Circuit breakers, fallbacks multi-região, chunking, busca híbrida e RAG em escala.',
        taskStatements: [
          {
            id: 'ccdvp-1-1',
            code: '1.1',
            title: { pt: 'Projetar integrações resilientes com circuit breakers e RAG híbrido', en: 'Design resilient integrations with circuit breakers and hybrid RAG' },
            summary: 'Combinar BM25 + embeddings + reranking e políticas de fallback sob degradação.',
          },
        ],
      },
      {
        id: 'ccdvp-d2',
        trackId: 'ccdv-p',
        number: 2,
        title: { pt: 'Arquitetura Avançada de Agentes e Execução Durável', en: 'Advanced Agent Architecture and Orchestration' },
        weight: 17,
        description: 'Hierarquias supervisor/worker, execução durável, checkpointing e memória persistente.',
        taskStatements: [
          {
            id: 'ccdvp-2-1',
            code: '2.1',
            title: { pt: 'Implementar checkpointing, idempotência e recuperação de falhas em agentes', en: 'Implement checkpointing, idempotency, and failure recovery in agents' },
            summary: 'Garantir retomada determinística sem reexecutar efeitos colaterais.',
          },
        ],
      },
      {
        id: 'ccdvp-d3',
        trackId: 'ccdv-p',
        number: 3,
        title: { pt: 'Observabilidade e Monitoramento em Produção', en: 'Observability and Production Monitoring' },
        weight: 12,
        description: 'Telemetria, tracing de loops agênticos com OpenTelemetry, SLOs e análise de coortes de falha.',
        taskStatements: [
          {
            id: 'ccdvp-3-1',
            code: '3.1',
            title: { pt: 'Instrumentar traces OpenTelemetry para spans de modelo e tool calls', en: 'Instrument OpenTelemetry traces for model spans and tool calls' },
            summary: 'Correlacionar latência, tokens, cache hits e falhas por tenant/versão.',
          },
        ],
      },
      {
        id: 'ccdvp-d4',
        trackId: 'ccdv-p',
        number: 4,
        title: { pt: 'Engenharia de Avaliação e QA', en: 'Evaluation Engineering and Quality Assurance' },
        weight: 12,
        description: 'Golden datasets, pipelines de regressão e calibração de LLM-as-a-Judge contra humanos.',
        taskStatements: [
          {
            id: 'ccdvp-4-1',
            code: '4.1',
            title: { pt: 'Calibrar juízes LLM contra benchmarks humanos e evitar viés de posição', en: 'Calibrate LLM judges against human benchmarks and mitigate position bias' },
            summary: 'Medir concordância Cohen kappa / F1 e rodar gates de regressão no CI.',
          },
        ],
      },
      {
        id: 'ccdvp-d5',
        trackId: 'ccdv-p',
        number: 5,
        title: { pt: 'Guardrails de Runtime e Segurança em Produção', en: 'Runtime Guardrails and Production Security' },
        weight: 11,
        description: 'Defesas em camadas fora do contexto do modelo, sanitização e proteção contra injection.',
        taskStatements: [
          {
            id: 'ccdvp-5-1',
            code: '5.1',
            title: { pt: 'Enforçar políticas determinísticas fora do prompt (policy engine / sandbox)', en: 'Enforce deterministic policies outside the prompt (policy engine / sandbox)' },
            summary: 'Nunca depender apenas de instruções no system prompt para segurança crítica.',
          },
        ],
      },
      {
        id: 'ccdvp-d6',
        trackId: 'ccdv-p',
        number: 6,
        title: { pt: 'Debugging Avançado e Resposta a Incidentes', en: 'Advanced Debugging and Incident Response' },
        weight: 10,
        description: 'Diagnóstico de falhas complexas em runtime, isolamento de causa raiz e post-mortems.',
        taskStatements: [
          {
            id: 'ccdvp-6-1',
            code: '6.1',
            title: { pt: 'Isolar causa raiz entre regressão de prompt, tool schema ou drift de dados', en: 'Isolate root cause across prompt regression, tool schema, or data drift' },
            summary: 'Usar replay determinístico de traces para reproduzir incidentes.',
          },
        ],
      },
      {
        id: 'ccdvp-d7',
        trackId: 'ccdv-p',
        number: 7,
        title: { pt: 'Operação de Frotas de Agentes de Software', en: 'Agent Fleet Operations for Software Delivery' },
        weight: 10,
        description: 'Frotas de coding agents, workflow hooks, guardrails de geração de código e pipelines automatizados.',
        taskStatements: [
          {
            id: 'ccdvp-7-1',
            code: '7.1',
            title: { pt: 'Governar frotas de Claude Code em CI/CD com sandboxes e auditoria', en: 'Govern Claude Code fleets in CI/CD with sandboxes and auditing' },
            summary: 'Controlar permissões de escrita, testes obrigatórios e revisão humana.',
          },
        ],
      },
      {
        id: 'ccdvp-d8',
        trackId: 'ccdv-p',
        number: 8,
        title: { pt: 'Otimização de Custo e Latência em Escala', en: 'Cost and Latency Optimization at Scale' },
        weight: 8,
        description: 'Economia de Prompt Caching, throughput tokens/min e balanceamento sob carga.',
        taskStatements: [
          {
            id: 'ccdvp-8-1',
            code: '8.1',
            title: { pt: 'Maximizar cache hit ratio e rotear tráfego por tier de complexidade', en: 'Maximize cache hit ratio and route traffic by complexity tier' },
            summary: 'Analisar TTFT, TPOT e custo efetivo por tarefa concluída.',
          },
        ],
      },
    ],
  },
  {
    id: 'ccar-p',
    code: 'CCAR-P',
    name: 'Claude Certified Architect – Professional',
    level: 'Professional',
    role: 'Enterprise & Principal AI Architects',
    order: 5,
    blueprintVersion: 'v1.1',
    effectiveDate: '2026-12-07',
    questionCount: 70,
    scoredCount: 60,
    durationMinutes: 120,
    passingScore: 720,
    targetScore: 850,
    feeUsd: 175,
    partnerRequired: true,
    summary:
      'Topo da trilha de arquitetura enterprise: integração multi-cloud (Anthropic API, AWS Bedrock, GCP Vertex AI), governança/compliance, comunicação com executivos e defesa contra over-engineering.',
    blueprintNote:
      'Blueprint v1.1 (07/12/2026) expande para 70 questões (60 pontuadas) distribuídas em 7 domínios enterprise.',
    domains: [
      {
        id: 'ccarp-d1',
        trackId: 'ccar-p',
        number: 1,
        title: { pt: 'Integração Enterprise (API, MCP, Bedrock, Vertex AI)', en: 'Integration' },
        weight: 19,
        description: 'MCP distribuído atrás de firewalls, Bedrock/Vertex AI multi-região, Agent SDK e streaming.',
        taskStatements: [
          {
            id: 'ccarp-1-1',
            code: '1.1',
            title: { pt: 'Escolher e integrar Anthropic API vs. AWS Bedrock vs. GCP Vertex AI', en: 'Select and integrate Anthropic API vs. AWS Bedrock vs. GCP Vertex AI' },
            summary: 'Alinhar residência de dados, IAM/VPC, quotas e suporte a recursos como Prompt Caching.',
          },
        ],
      },
      {
        id: 'ccarp-d2',
        trackId: 'ccar-p',
        number: 2,
        title: { pt: 'Design de Solução e Arquitetura', en: 'Solution Design and Architecture' },
        weight: 17,
        description: 'Tradução de requisitos complexos em workflows ou agentes sem over-engineering, RAG robusto.',
        taskStatements: [
          {
            id: 'ccarp-2-1',
            code: '2.1',
            title: { pt: 'Defender trade-offs arquiteturais evitando o anti-padrão "bigger hammer"', en: 'Defend architectural trade-offs avoiding the "bigger hammer" anti-pattern' },
            summary: 'Preferir workflow determinístico quando o fluxo é previsível em vez de agente autônomo.',
          },
        ],
      },
      {
        id: 'ccarp-d3',
        trackId: 'ccar-p',
        number: 3,
        title: { pt: 'Avaliação, Testes e Otimização', en: 'Evaluation, Testing and Optimization' },
        weight: 16,
        description: 'Suites automatizadas, monitoramento contínuo, latência e otimização econômica.',
        taskStatements: [
          {
            id: 'ccarp-3-1',
            code: '3.1',
            title: { pt: 'Projetar frameworks de avaliação contínua ligados a KPIs de negócio', en: 'Design continuous evaluation frameworks tied to business KPIs' },
            summary: 'Estabelecer baselines antes de migrar modelos ou prompts em produção.',
          },
        ],
      },
      {
        id: 'ccarp-d4',
        trackId: 'ccar-p',
        number: 4,
        title: { pt: 'Governança, Segurança e Gestão de Risco', en: 'Governance, Safety and Risk Management' },
        weight: 14,
        description: 'Least privilege em ferramentas, zero data retention, auditoria, compliance e HITL.',
        taskStatements: [
          {
            id: 'ccarp-4-1',
            code: '4.1',
            title: { pt: 'Aplicar menor privilégio, auditoria e políticas zero-retention em escala', en: 'Enforce least privilege, auditing, and zero-retention policies at scale' },
            summary: 'Prevenir ações destrutivas autônomas e garantir rastreabilidade regulatória.',
          },
        ],
      },
      {
        id: 'ccarp-d5',
        trackId: 'ccar-p',
        number: 5,
        title: { pt: 'Comunicação com Stakeholders e Ciclo de Vida', en: 'Stakeholder Communication and Lifecycle Management' },
        weight: 14,
        description: 'Defesa de trade-offs para executivos, gestão de risco e ciclo de vida do discovery à escala.',
        taskStatements: [
          {
            id: 'ccarp-5-1',
            code: '5.1',
            title: { pt: 'Comunicar limites probabilísticos, custos e planos de mitigação a stakeholders', en: 'Communicate probabilistic limits, cost models, and mitigations to stakeholders' },
            summary: 'Traduzir taxas de erro e SLAs técnicos em decisões de negócio claras.',
          },
        ],
      },
      {
        id: 'ccarp-d6',
        trackId: 'ccar-p',
        number: 6,
        title: { pt: 'Modelos Claude, Prompting e Engenharia de Contexto', en: 'Claude Models, Prompting and Context Engineering' },
        weight: 13,
        description: 'Seleção estratégica de tiers, Skills modulares, CLAUDE.md e eficiência de contexto.',
        taskStatements: [
          {
            id: 'ccarp-6-1',
            code: '6.1',
            title: { pt: 'Padronizar bibliotecas organizacionais de prompts, Skills e gestão de contexto', en: 'Standardize organizational prompt libraries, Skills, and context governance' },
            summary: 'Manter consistência entre equipes com versionamento e atualização segura de RAG.',
          },
        ],
      },
      {
        id: 'ccarp-d7',
        trackId: 'ccar-p',
        number: 7,
        title: { pt: 'Produtividade Dev e Habilitação Operacional', en: 'Developer Productivity and Operational Enablement' },
        weight: 7,
        description: 'Ecossistema Claude Code, padrões de time, parâmetros de CLI e loops operacionais.',
        taskStatements: [
          {
            id: 'ccarp-7-1',
            code: '7.1',
            title: { pt: 'Escalar adoção de Claude Code e enablement de engenharia na organização', en: 'Scale Claude Code adoption and engineering enablement across teams' },
            summary: 'Definir governança de hooks, MCPs internos e revisão de PRs assistidos.',
          },
        ],
      },
    ],
  },
];

export function getTrackById(trackId: string): Track {
  return TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
}

