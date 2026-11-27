import { Flashcard, Lesson, Question, Scenario } from '../types/certification';

export const PRO_SCENARIOS: Scenario[] = [
  {
    id: 'ccdvp-sc-1',
    trackId: 'ccdv-p',
    title: {
      pt: 'Cenário Prod Dev: RAG Híbrido, OpenTelemetry e Execução Durável',
      en: 'Prod Dev Scenario: Hybrid RAG, OpenTelemetry, and Durable Execution',
    },
    context: {
      pt: 'Um agente corporativo processa pedidos financeiros de longa duração com múltiplos passos externos. Durante um pico, o sistema sofreu timeout na etapa 3 e reexecutou uma cobrança duplicada ao reiniciar, sem traces correlacionados.',
      en: 'An enterprise agent processes long-running financial workflows across external APIs. During a traffic spike, step 3 timed out and re-executed a duplicate charge upon restart, with no correlated traces.',
    },
    architectureNotes: 'Cobre CCDV-P D1 (20%), D2 (Durable Execution 17%) e D3 (OpenTelemetry 12%).',
  },
  {
    id: 'ccarp-sc-1',
    trackId: 'ccar-p',
    title: {
      pt: 'Cenário Enterprise Architect: Multi-Cloud (Bedrock vs Vertex vs API) e Governança',
      en: 'Enterprise Architect Scenario: Multi-Cloud (Bedrock vs Vertex vs API) and Governance',
    },
    context: {
      pt: 'Um banco multinacional precisa escolher a topologia para um sistema de análise de crédito com Claude, exigindo residência de dados na UE, VPC privada, zero retenção de dados e justificativa de ROI contra sobre-engenharia.',
      en: 'A multinational bank must choose the topology for a Claude-powered credit analysis system requiring EU data residency, private VPC networking, zero data retention, and ROI justification avoiding over-engineering.',
    },
    architectureNotes: 'Cobre CCAR-P D1 (19%), D2 (17%), D4 (Governance 14%) e D5 (Stakeholders 14%).',
  },
];

export const PRO_LESSONS: Lesson[] = [
  {
    id: 'ccdvp-l1',
    number: '0016',
    trackId: 'ccdv-p',
    domainId: 'ccdvp-d2',
    taskCode: '2.1 & 3.1',
    title: 'Execução Durável, Checkpointing, Idempotência e OpenTelemetry',
    subtitle: 'CCDV-P (D2 17% + D3 12%): garantindo retomada segura e observabilidade ponta a ponta em agentes de produção.',
    durationMinutes: 14,
    keyTakeaways: [
      'Agentes com efeitos colaterais (pagamentos, e-mails, gravações) exigem chaves de idempotência e checkpointing por etapa.',
      'Instrumente spans OpenTelemetry separando latência de modelo (TTFT, tokens, cache_read_input_tokens) de latência de tools MCP.',
      'Enforce guardrails críticos de segurança fora do prompt (policy engine determinístico + sandbox).',
    ],
    sections: [
      {
        heading: '1. Idempotência e Checkpointing em Agentes Longos',
        body: [
          'Se a etapa 3 de um workflow agêntico falha após a etapa 2 ter cobrado um cartão ou criado um registro, reiniciar do zero sem checkpoint e idempotency key duplica efeitos colaterais.',
          'O padrão de produção persiste o estado após cada tool call concluída e envia chaves de idempotência determinísticas derivadas do run_id + step_id.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Reiniciar o loop agêntico inteiro em caso de erro transiente sem checkpointing',
        wrongAssumption: 'Retries automáticos no nível da sessão são seguros mesmo com tools de escrita.',
        correctArchitecture: 'Persistir checkpoints por passo e exigir idempotency keys em toda mutação externa.',
      },
    ],
    microQuiz: [
      {
        id: 'ccdvp-l1-q1',
        prompt: 'Como evitar cobrança duplicada quando um agente falha na etapa 3 após concluir um pagamento na etapa 2?',
        options: [
          'Persistir checkpoints por etapa concluída e usar chaves de idempotência nas chamadas externas',
          'Aumentar max_tokens para que todas as etapas ocorram em uma única resposta textual',
          'Desativar logs e traces para acelerar o reinício imediato da conversa inteira',
          'Pedir ao modelo no system prompt que nunca repita cobranças em caso de erro',
        ],
        correctIndex: 0,
        explanation: 'Checkpointing de estado + idempotency keys garantem retomada segura sem reexecutar mutações já confirmadas.',
      },
    ],
    officialSource: {
      title: 'Anthropic Engineering — Building Effective Agents',
      url: 'https://www.anthropic.com/research/building-effective-agents',
      section: 'Production Reliability',
    },
    relatedTerms: ['Workflow vs. Agent ("Bigger Hammer" Anti-Pattern)'],
  },
  {
    id: 'ccarp-l1',
    number: '0017',
    trackId: 'ccar-p',
    domainId: 'ccarp-d1',
    taskCode: '1.1 & 2.1',
    title: 'Topologia Enterprise: Anthropic API vs. Bedrock vs. Vertex AI & Anti-Over-Engineering',
    subtitle: 'CCAR-P v1.1 (D1 19% + D2 17%): decisões de plataforma cloud, residência de dados e simplicidade arquitetural.',
    durationMinutes: 14,
    keyTakeaways: [
      'Escolha AWS Bedrock ou GCP Vertex AI quando houver requisitos estritos de IAM/VPC nativo, faturamento consolidado ou residência regional de dados.',
      'Escolha Anthropic API direta para acesso imediato aos recursos mais recentes, latência direta e menor acoplamento cloud.',
      'Evite o anti-padrão "Bigger Hammer": se um pipeline tem passos fixos e previsíveis, um workflow determinístico supera um agente autônomo em custo, latência e auditabilidade.',
    ],
    sections: [
      {
        heading: '1. Defendendo Trade-offs para Executivos e Auditoria',
        body: [
          'Na CCAR-P, questões apresentam requisitos regulatórios e financeiros onde candidatos técnicos às vezes propõem arquiteturas multi-agente complexas sem necessidade.',
          'O arquiteto sênior justifica a solução mais simples que atende SLA, compliance (zero data retention, least privilege) e KPIs de negócio mensuráveis.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Propor sistema multi-agente autônomo para ETL fixo de 3 etapas previsíveis',
        wrongAssumption: 'Arquitetura agêntica autônoma é sempre superior a workflows estruturados.',
        correctArchitecture: 'Adotar workflow determinístico (prompt chaining / routing) garantindo previsibilidade, menor custo e menor superfície de risco.',
      },
    ],
    microQuiz: [
      {
        id: 'ccarp-l1-q1',
        prompt: 'Um banco já opera 100% na AWS com controles rigorosos de VPC/IAM e exige residência de dados na UE. Qual opção de implantação do Claude atende melhor a governança?',
        options: [
          'Implantar Claude via Amazon Bedrock na região europeia dentro da arquitetura VPC/IAM existente',
          'Enviar dados bancários diretamente por chave pessoal sem VPC para reduzir configuração',
          'Construir um agente autônomo multi-região sem políticas de retenção definidas',
          'Rodar apenas prompts manuais no chat web público fora do perímetro corporativo',
        ],
        correctIndex: 0,
        explanation: 'Amazon Bedrock integra nativamente IAM, VPC PrivateLink e residência regional na UE dentro da governança AWS do banco.',
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Claude with Amazon Bedrock & Vertex AI',
      url: 'https://anthropic.skilljar.com',
      section: 'Enterprise Cloud Deployment',
    },
    relatedTerms: ['Workflow vs. Agent ("Bigger Hammer" Anti-Pattern)'],
  },
];

export const PRO_QUESTIONS: Question[] = [
  {
    id: 'ccdvp-q1',
    trackId: 'ccdv-p',
    domainId: 'ccdvp-d2',
    scenarioId: 'ccdvp-sc-1',
    taskCode: '2.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Para eliminar cobranças duplicadas após timeout na etapa 3 e permitir diagnóstico preciso de latência entre modelo e ferramentas MCP, qual solução deve ser implementada?',
      en: 'To eliminate duplicate charges after a step-3 timeout and enable precise latency diagnosis between model calls and MCP tools, which solution should be implemented?',
    },
    options: [
      {
        id: 'a',
        pt: 'Persistir checkpoints por etapa com chaves de idempotência e instrumentar spans OpenTelemetry por chamada',
        en: 'Persist per-step checkpoints with idempotency keys and instrument OpenTelemetry spans per call',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Checkpointing + idempotência previnem reexecução de efeitos colaterais e OTel isola gargalos de runtime.',
          en: 'Correct. Checkpointing + idempotency prevent duplicate side effects and OTel isolates runtime bottlenecks.',
        },
      },
      {
        id: 'b',
        pt: 'Substituir todas as ferramentas MCP por instruções textuais pedindo ao modelo que lembre pagamentos feitos',
        en: 'Replace all MCP tools with text instructions asking the model to remember completed payments',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Memória textual do modelo não garante atomicidade nem idempotência transacional.',
          en: 'Incorrect. Model text memory does not provide transactional atomicity or idempotency.',
        },
      },
      {
        id: 'c',
        pt: 'Desativar timeouts HTTP nas ferramentas externas para que nenhuma etapa seja interrompida',
        en: 'Disable HTTP timeouts on external tools so no workflow step is ever interrupted',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Remover timeouts gera travamento de workers e esgotamento de conexões em produção.',
          en: 'Incorrect. Removing timeouts causes worker exhaustion and cascading hangs in production.',
        },
      },
      {
        id: 'd',
        pt: 'Reiniciar a sessão do zero automaticamente três vezes sempre que qualquer erro HTTP ocorrer',
        en: 'Automatically restart the entire session from scratch three times whenever any HTTP error occurs',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Reiniciar do zero sem checkpointing multiplica o problema de cobranças duplicadas.',
          en: 'Incorrect. Restarting from scratch without checkpointing multiplies duplicate charge incidents.',
        },
      },
    ],
    officialSource: {
      title: 'CCDV-P Exam Guide — Domains 2 & 3',
      url: 'https://www.anthropic.com/research/building-effective-agents',
    },
    lessonId: 'ccdvp-l1',
  },
  {
    id: 'ccarp-q1',
    trackId: 'ccar-p',
    domainId: 'ccarp-d2',
    scenarioId: 'ccarp-sc-1',
    taskCode: '2.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'O fluxo de análise de crédito tem exatamente 4 etapas fixas e auditáveis (extração de balanço, cálculo de índices, checagem de política e minuta). Um fornecedor propõe um enxame de 6 agentes autônomos negociando livremente. Qual recomendação reflete a arquitetura recomendada pela Anthropic?',
      en: 'The credit analysis flow has exactly 4 fixed, auditable stages (balance extraction, ratio calculation, policy check, and draft memo). A vendor proposes a swarm of 6 autonomous agents negotiating freely. Which recommendation reflects Anthropic’s recommended architecture?',
    },
    options: [
      {
        id: 'a',
        pt: 'Adotar um workflow determinístico encadeado com validação programática e HITL, evitando over-engineering agêntico',
        en: 'Adopt a deterministic chained workflow with programmatic validation and HITL, avoiding agentic over-engineering',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Evita o anti-padrão "bigger hammer", reduz custo/latência e garante auditabilidade regulatória.',
          en: 'Correct. Avoids the "bigger hammer" anti-pattern, lowers cost/latency, and ensures regulatory auditability.',
        },
      },
      {
        id: 'b',
        pt: 'Expandir para dez agentes autônomos paralelos para aumentar a diversidade criativa dos cálculos financeiros',
        en: 'Expand to ten parallel autonomous agents to increase creative diversity in financial calculations',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Cálculos financeiros exigem determinismo, não criatividade multi-agente.',
          en: 'Incorrect. Financial calculations require determinism, not multi-agent creativity.',
        },
      },
      {
        id: 'c',
        pt: 'Remover a etapa de validação humana para compensar o custo adicional da orquestração autônoma',
        en: 'Remove the human validation stage to offset the additional cost of autonomous orchestration',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Análise de crédito bancária é decisão de alto risco regulatório que exige governança HITL.',
          en: 'Incorrect. Bank credit analysis is a high-risk regulated decision requiring HITL governance.',
        },
      },
      {
        id: 'd',
        pt: 'Substituir as quatro etapas por um único prompt sem schema estruturado rodando em Haiku',
        en: 'Replace all four stages with a single unstructured prompt running on Haiku',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Um prompt único não estruturado compromete precisão e rastreabilidade em crédito corporativo.',
          en: 'Incorrect. A single unstructured prompt compromises accuracy and traceability in corporate credit.',
        },
      },
    ],
    officialSource: {
      title: 'Building Effective Agents — When to Use Workflows vs Agents',
      url: 'https://www.anthropic.com/research/building-effective-agents',
    },
    lessonId: 'ccarp-l1',
  },
];

export const PRO_FLASHCARDS: Flashcard[] = [
  {
    id: 'pro-fc-1',
    trackId: 'ccdv-p',
    domainId: 'ccdvp-d5',
    front: {
      pt: 'Onde devem ser aplicadas políticas críticas de segurança em agentes de produção?',
      en: 'Where should critical security policies be enforced in production agents?',
    },
    back: {
      pt: 'Fora do contexto do modelo (deterministically): PreToolUse hooks, policy engines, RBAC/least privilege e sandboxes. Nunca dependa só de instruções no prompt.',
      en: 'Outside the model context (deterministically): PreToolUse hooks, policy engines, least-privilege RBAC, and sandboxes.',
    },
    tag: 'CCDV-P D5 · 11%',
    sourceUrl: 'https://github.com/anthropics/claude-agent-sdk-python',
  },
  {
    id: 'pro-fc-2',
    trackId: 'ccar-p',
    domainId: 'ccarp-d1',
    front: {
      pt: 'Quando escolher AWS Bedrock / GCP Vertex AI em vez da Anthropic API direta?',
      en: 'When should you choose AWS Bedrock / GCP Vertex AI over the direct Anthropic API?',
    },
    back: {
      pt: 'Quando a organização exige residência regional de dados, rede privada VPC, IAM nativo da nuvem, faturamento consolidado ou compliance cloud já auditado.',
      en: 'When the enterprise requires regional data residency, private VPC networking, native cloud IAM, or consolidated cloud billing/compliance.',
    },
    tag: 'CCAR-P D1 · 19%',
    sourceUrl: 'https://anthropic.skilljar.com',
  },
];

