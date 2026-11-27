import { Flashcard, Lesson, Question, Scenario } from '../types/certification';

export const CCAR_SCENARIOS: Scenario[] = [
  {
    id: 'ccar-sc-1',
    trackId: 'ccar-f',
    title: {
      pt: 'Cenário Oficial 1: Customer Support Agent Systems',
      en: 'Official Scenario 1: Customer Support Agent Systems',
    },
    context: {
      pt: 'Agente de suporte omnichannel gerencia histórico longo de clientes, consulta pedidos via MCP, aplica políticas de reembolso e escala exceções para atendentes humanos. Após 15 turnos, o agente começou a esquecer o ID do pedido e valores exatos de reembolso.',
      en: 'An omnichannel support agent manages long customer histories, queries orders via MCP, applies refund policies, and escalates exceptions to human agents. After 15 turns, the agent began forgetting order IDs and exact refund amounts.',
    },
    architectureNotes: 'Testa Domínio 1 (stop_reason, HITL), Domínio 4 (MCP isError) e Domínio 5 (Case Facts Block vs sumarização progressiva).',
  },
  {
    id: 'ccar-sc-2',
    trackId: 'ccar-f',
    title: {
      pt: 'Cenário Oficial 2: Code Generation & Claude Code Workflows',
      en: 'Official Scenario 2: Code Generation & Claude Code Workflows',
    },
    context: {
      pt: 'Uma equipe de 30 engenheiros usa Claude Code em um monorepo TypeScript/Python. Um dev sênior colocou regras de lint e arquitetura no seu ~/.claude/CLAUDE.md e estranhou que novos membros clonando o repo não recebem essas instruções.',
      en: 'A 30-engineer team uses Claude Code in a TypeScript/Python monorepo. A senior dev placed lint and architecture rules in ~/.claude/CLAUDE.md and was surprised that teammates cloning the repo do not receive them.',
    },
    architectureNotes: 'Testa Domínio 2 (Claude Code 20%: hierarquia CLAUDE.md, .claude/rules/, @imports, Plan Mode).',
  },
  {
    id: 'ccar-sc-3',
    trackId: 'ccar-f',
    title: {
      pt: 'Cenário Oficial 3: Multi-Agent Research Pipelines',
      en: 'Official Scenario 3: Multi-Agent Research Pipelines',
    },
    context: {
      pt: 'Sistema coordenador-subagentes (hub-and-spoke) pesquisa fontes paralelas e sintetiza relatórios. Subagentes estão falhando por não enxergarem restrições discutidas apenas com o coordenador, e um coordenador não consegue disparar subagentes.',
      en: 'A coordinator-subagent (hub-and-spoke) system researches parallel sources and synthesizes reports. Subagents fail because they cannot see constraints discussed only with the coordinator, and one coordinator cannot spawn subagents.',
    },
    architectureNotes: 'Testa Domínio 1 (27%: hub-and-spoke, Task tool, allowedTools, isolamento de contexto de subagentes).',
  },
  {
    id: 'ccar-sc-4',
    trackId: 'ccar-f',
    title: {
      pt: 'Cenário Oficial 4: Developer Productivity Tools',
      en: 'Official Scenario 4: Developer Productivity Tools',
    },
    context: {
      pt: 'Ferramenta interna conectou 48 tools MCP de bancos, Jira, GitHub e logs ao mesmo tempo. A precisão de seleção de ferramentas despencou, ferramentas parecidas são confundidas e erros retornam stack traces gigantes.',
      en: 'An internal tool connected 48 MCP tools from databases, Jira, GitHub, and logs simultaneously. Tool selection accuracy collapsed, similar tools are confused, and errors return massive stack traces.',
    },
    architectureNotes: 'Testa Domínio 4 (18%: Tool Degradation Cliff, descrições determinísticas sem sobreposição, poda de JSON, isError).',
  },
  {
    id: 'ccar-sc-5',
    trackId: 'ccar-f',
    title: {
      pt: 'Cenário Oficial 5: Claude Code in CI/CD Pipelines',
      en: 'Official Scenario 5: Claude Code in CI/CD Pipelines',
    },
    context: {
      pt: 'Bot automatizado de code review em PRs recebeu a instrução "seja conservador e reporte apenas problemas de alta confiança". Ele está gerando dezenas de comentários triviais de estilo por PR, fazendo os desenvolvedores ignorarem o bot por completo.',
      en: 'An automated PR code review bot was instructed to "be conservative and only report high-confidence issues." It posts dozens of trivial style comments per PR, causing developers to ignore the bot entirely.',
    },
    architectureNotes: 'Testa Domínio 3 (20%: Task Statement 4.1 — critérios categóricos REPORT/SKIP vs diretivas vagas e colapso de confiança).',
  },
  {
    id: 'ccar-sc-6',
    trackId: 'ccar-f',
    title: {
      pt: 'Cenário Oficial 6: Structured Data Extraction Pipelines',
      en: 'Official Scenario 6: Structured Data Extraction Pipelines',
    },
    context: {
      pt: 'Pipeline extrai faturas e laudos médicos complexos para JSON estrito consumido por ERP. Ocasionalmente campos numéricos vêm como string ou campos opcionais são inventados quando ausentes no documento.',
      en: 'A pipeline extracts complex invoices and medical filings into strict JSON consumed by an ERP. Occasionally numeric fields arrive as strings or optional fields are fabricated when absent from the source.',
    },
    architectureNotes: 'Testa Domínio 3 (JSON Schema estrito, validation retry loop, nullable fields) e Domínio 5 (confiabilidade).',
  },
];

export const CCAR_LESSONS: Lesson[] = [
  {
    id: 'ccar-l1',
    number: '0011',
    trackId: 'ccar-f',
    domainId: 'ccar-d1',
    taskCode: '1.1, 1.2 & 1.3',
    title: 'Orquestração Agêntica: stop_reason, Hub-and-Spoke e Subagentes',
    subtitle: 'Domínio 1 (27% da CCAR-F): o coração da arquitetura agêntica da Anthropic.',
    durationMinutes: 15,
    keyTakeaways: [
      'Controle o loop exclusivamente via response.stop_reason ("tool_use" vs "end_turn"). Limite de iterações (ex.: max 20) é apenas rede de segurança, nunca controle primário.',
      'Subagentes iniciam com contexto ISOLADO: eles não herdam automaticamente o histórico do agente coordenador.',
      'Para um coordenador invocar subagentes no Agent SDK, allowedTools precisa incluir explicitamente "Task".',
    ],
    sections: [
      {
        heading: '1. Task Statement 1.1 — Loop Agêntico por stop_reason',
        body: [
          'Um anti-padrão clássico cobrado na prova é verificar se a resposta contém a palavra "FINAL ANSWER" ou contar turnos fixos para encerrar o agente. O sinal oficial e determinístico é response.stop_reason.',
        ],
      },
      {
        heading: '2. Task Statements 1.2 & 1.3 — Hub-and-Spoke e Passagem de Contexto',
        body: [
          'Na arquitetura hub-and-spoke, o coordenador decompõe o objetivo, delega subtarefas especializadas via Task tool e sintetiza os retornos. Como cada subagente nasce em contexto limpo, todas as restrições, IDs e critérios precisam ser passados explicitamente na delegação.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Assumir que subagentes herdam a conversa inteira do coordenador automaticamente',
        wrongAssumption: 'Enviar apenas "pesquise o item 2" para o subagente esperando que ele conheça as restrições do turno 1.',
        correctArchitecture: 'Empacotar explicitamente contexto, restrições e formato de retorno no prompt enviado via Task tool.',
      },
    ],
    microQuiz: [
      {
        id: 'ccar-l1-q1',
        prompt: 'Um agente coordenador no Agent SDK falha ao tentar delegar pesquisa para subagentes, embora os subagentes estejam definidos. Qual configuração costuma estar faltando?',
        options: [
          'Incluir explicitamente "Task" na lista allowedTools do agente coordenador',
          'Aumentar max_tokens do coordenador para dobrar o tamanho da resposta',
          'Ativar sumarização progressiva antes de enviar qualquer mensagem inicial',
          'Remover todas as descrições das ferramentas para evitar conflito de nomes',
        ],
        correctIndex: 0,
        explanation: 'Sem "Task" em allowedTools, o coordenador não possui permissão para invocar subagentes (Task Statement 1.3).',
      },
    ],
    officialSource: {
      title: 'CCAR-F Official Exam Guide — Domain 1 (Task Statements 1.1–1.3)',
      url: 'https://github.com/anthropics/claude-agent-sdk-python',
      section: 'Agentic Loops & Subagent Spawning',
    },
    relatedTerms: ['stop_reason (tool_use vs end_turn)', 'Subagent Context Isolation & Task Tool'],
  },
  {
    id: 'ccar-l2',
    number: '0012',
    trackId: 'ccar-f',
    domainId: 'ccar-d2',
    taskCode: '3.1 & 3.2',
    title: 'Claude Code em Equipe: Hierarquia CLAUDE.md, @imports e CI/CD',
    subtitle: 'Domínio 2 (20% da CCAR-F): escopo de configuração, modularidade e automação segura.',
    durationMinutes: 13,
    keyTakeaways: [
      '3 níveis de hierarquia: User (~/.claude/CLAUDE.md — local/pessoal), Project (./CLAUDE.md ou .claude/CLAUDE.md — versionado no Git) e Directory (subpacotes).',
      'Use diretivas @path e o diretório .claude/rules/ para modularizar regras sem inflar um único arquivo.',
      'Use Plan Mode antes de refatorações multi-arquivo e hooks para validações determinísticas no CI.',
    ],
    sections: [
      {
        heading: '1. Task Statement 3.1 — Armadilha de Escopo User vs Project',
        body: [
          'Regras colocadas em ~/.claude/CLAUDE.md nunca viajam pelo Git. Padrões compartilhados de build, teste, estilo e segurança da equipe pertencem obrigatoriamente a ./CLAUDE.md ou .claude/rules/ dentro do repositório.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Salvar padrões do time em ~/.claude/CLAUDE.md esperando propagação no Git',
        wrongAssumption: 'Qualquer arquivo CLAUDE.md é sincronizado com o repositório remoto.',
        correctArchitecture: '~/.claude/CLAUDE.md é estritamente pessoal; padrões do time vão no repositório (./CLAUDE.md + .claude/rules/).',
      },
    ],
    microQuiz: [
      {
        id: 'ccar-l2-q1',
        prompt: 'Como organizar regras específicas de banco de dados e segurança no Claude Code para que toda a equipe receba via Git sem criar um único arquivo gigante?',
        options: [
          'Modularizar em .claude/rules/ e referenciar com @path no CLAUDE.md do repositório',
          'Salvar todas as regras no arquivo pessoal ~/.claude/CLAUDE.md do tech lead',
          'Colar todas as regras manualmente no início de cada nova sessão de terminal',
          'Desativar o carregamento automático de CLAUDE.md em todos os diretórios',
        ],
        correctIndex: 0,
        explanation: 'CLAUDE.md versionado no repositório com @path imports e .claude/rules/ mantém modularidade e compartilhamento automático via Git.',
      },
    ],
    officialSource: {
      title: 'Claude Code Best Practices — Memory & CLAUDE.md Hierarchy',
      url: 'https://code.claude.com/docs/en/best-practices',
      section: 'CLAUDE.md Organization',
    },
    relatedTerms: ['CLAUDE.md Hierarchy'],
  },
  {
    id: 'ccar-l3',
    number: '0013',
    trackId: 'ccar-f',
    domainId: 'ccar-d3',
    taskCode: '4.1 & 4.2',
    title: 'Critérios REPORT/SKIP e Saída Estruturada Confiável',
    subtitle: 'Domínio 3 (20% da CCAR-F): eliminando falsos positivos e garantindo JSON Schema estrito.',
    durationMinutes: 13,
    keyTakeaways: [
      'Instruções vagas ("seja conservador", "alta confiança") falham porque modelos não calibram limiares probabilísticos implícitos.',
      'Use critérios categóricos explícitos REPORT / SKIP para prevenir fadiga de alertas e colapso de confiança.',
      'Combine JSON Schema estrito com campos nullable (em vez de forçar preenchimento) e loop de validação/retry.',
    ],
    sections: [
      {
        heading: '1. Task Statement 4.1 — Prevenindo Trust Collapse',
        body: [
          'Em bots de code review (Cenário 5) ou extração, excesso de falsos positivos faz os usuários ignorarem até os alertas críticos reais. Substitua adjetivos subjetivos por regras binárias observáveis: o que REPORTAR e o que IGNORAR (SKIP).',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Pedir "reporte apenas se tiver 95% de confiança" em vez de critérios REPORT/SKIP',
        wrongAssumption: 'Thresholds numéricos subjetivos reduzem falsos positivos de forma consistente.',
        correctArchitecture: 'Definir categorias objetivas de REPORT vs SKIP (ex.: REPORT contradição código-comentário; SKIP preferência de estilo).',
      },
    ],
    microQuiz: [
      {
        id: 'ccar-l3-q1',
        prompt: 'Um bot de PR review instruído a "ser conservador" ainda gera muitos alertas irrelevantes de estilo. Qual ajuste resolve o problema conforme o Task Statement 4.1?',
        options: [
          'Substituir a diretiva vaga por critérios binários explícitos de REPORT e SKIP',
          'Trocar a frase para "seja extremamente conservador" em letras maiúsculas',
          'Permitir que o bot comente livremente sem restrições de categorias',
          'Reduzir o contexto do diff para apenas a primeira linha de cada arquivo',
        ],
        correctIndex: 0,
        explanation: 'Critérios categóricos REPORT / SKIP eliminam ambiguidade e reduzem drasticamente falsos positivos.',
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Prompt Engineering & Structured Outputs',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
      section: 'Explicit Criteria',
    },
    relatedTerms: ['Categorical REPORT / SKIP Criteria'],
  },
  {
    id: 'ccar-l4',
    number: '0014',
    trackId: 'ccar-f',
    domainId: 'ccar-d4',
    taskCode: '2.1 & 2.2',
    title: 'Design Determinístico de Tools e Taxonomia MCP isError',
    subtitle: 'Domínio 4 (18% da CCAR-F): fronteiras sem sobreposição, limite de tools e recuperação inteligente de erros.',
    durationMinutes: 13,
    keyTakeaways: [
      'Descrições de ferramentas atuam como seletores determinísticos: explique quando usar E quando NÃO usar cada tool.',
      'Evite o "Tool Degradation Cliff": carregar 40+ tools simultaneamente derruba precisão e infla tokens.',
      'Use isError: true no MCP diferenciando 4 categorias: transient, validation, business e permission.',
    ],
    sections: [
      {
        heading: '1. Task Statements 2.1 & 2.2 — Fronteiras & Recuperação de Erros',
        body: [
          'Quando duas ferramentas têm nomes/descrições parecidas (ex.: search_orders vs lookup_customer_order), o modelo oscila. Consolide ou defina fronteiras mútuas exclusivas.',
          'Se uma tool MCP lança exceção genérica sem isError estruturado, o agente ou trava ou repete a mesma chamada inválida em loop.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Expor todos os 50 endpoints da empresa como 50 tools MCP simultâneas',
        wrongAssumption: 'Dar todas as ferramentas disponíveis torna o agente mais capaz.',
        correctArchitecture: 'Escopar ferramentas por agente/etapa ou usar descoberta sob demanda para evitar degradação de seleção.',
      },
    ],
    microQuiz: [
      {
        id: 'ccar-l4-q1',
        prompt: 'Uma ferramenta MCP falha por formato inválido de CEP enviado pelo agente. Qual retorno permite que o agente se recupere sozinho no próximo turno?',
        options: [
          'Retornar isError: true com categoria validation e instrução clara do formato esperado',
          'Encerrar o processo do servidor MCP com exit code 1 imediatamente',
          'Retornar isError: false com lista vazia simulando que nenhum CEP existe',
          'Devolver um stack trace completo de 200 linhas da linguagem do servidor',
        ],
        correctIndex: 0,
        explanation: 'isError: true com categoria validation e dica acionável permite que o agente corrija os parâmetros na próxima iteração.',
      },
    ],
    officialSource: {
      title: 'Anthropic Engineering — Writing Effective Tools for Agents',
      url: 'https://www.anthropic.com/engineering/writing-tools-for-agents',
      section: 'Tool Boundaries & Error Responses',
    },
    relatedTerms: ['MCP isError Flag & Error Taxonomy', 'Tool Degradation Cliff'],
  },
  {
    id: 'ccar-l5',
    number: '0015',
    trackId: 'ccar-f',
    domainId: 'ccar-d5',
    taskCode: '5.1 & 5.2',
    title: 'Context Engineering: Case Facts Block e Poda de Tool Outputs',
    subtitle: 'Domínio 5 (15% da CCAR-F): vencendo a armadilha da sumarização progressiva e o efeito lost-in-the-middle.',
    durationMinutes: 12,
    keyTakeaways: [
      'Sumarização progressiva livre apaga valores exatos (IDs de pedido, valores monetários, percentuais, datas).',
      'Mantenha um Case Facts Block estruturado e não sumarizado injetado a cada turno para preservar fatos transacionais.',
      'Pode campos irrelevantes de payloads JSON retornados por tools (ex.: manter 5 de 40 campos) antes de entrarem no histórico.',
    ],
    sections: [
      {
        heading: '1. Task Statements 5.1 & 5.2 — Preservação de Fatos & Higiene de Contexto',
        body: [
          'Em sessões longas de suporte (Cenário 1), resumir turnos antigos como texto corrido transforma "$142.87 do pedido #ORD-99120" em "um reembolso recente". O padrão Case Facts Block mantém esses dados exatos imunes à compactação.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Confiar em sumarização automática genérica para preservar IDs e valores exatos',
        wrongAssumption: 'O resumo automático sempre retém todos os números relevantes.',
        correctArchitecture: 'Extrair fatos críticos para um Case Facts Block dedicado e podar campos inúteis de tool outputs.',
      },
    ],
    microQuiz: [
      {
        id: 'ccar-l5-q1',
        prompt: 'Após 18 turnos de atendimento, um agente perde o número exato do pedido porque o histórico foi comprimido por sumarização progressiva. Qual padrão resolve isso?',
        options: [
          'Manter um Case Facts Block não sumarizado injetado continuamente com IDs e valores',
          'Desativar todas as ferramentas MCP após o décimo turno da conversa',
          'Aumentar a temperatura para que o modelo tente recordar números antigos',
          'Salvar o histórico inteiro com 40 campos de JSON bruto sem nenhuma poda',
        ],
        correctIndex: 0,
        explanation: 'O Case Facts Block preserva dados transacionais críticos sem sofrer perda por compressão.',
      },
    ],
    officialSource: {
      title: 'Anthropic Engineering — Effective Context Engineering for AI Agents',
      url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
      section: 'Context Preservation & Tool Output Pruning',
    },
    relatedTerms: ['Case Facts Block Pattern'],
  },
];

export const CCAR_QUESTIONS: Question[] = [
  {
    id: 'ccar-q1',
    trackId: 'ccar-f',
    domainId: 'ccar-d1',
    scenarioId: 'ccar-sc-3',
    taskCode: '1.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Um engenheiro implementou um loop agêntico que verifica se o texto da resposta contém a string "TASK_COMPLETE" para encerrar a execução e usa max_iterations=10 como critério principal de parada. Qual falha arquitetural existe nessa abordagem?',
      en: 'An engineer implemented an agentic loop that checks whether response text contains "TASK_COMPLETE" to stop execution and relies on max_iterations=10 as the primary termination control. What architectural flaw exists in this approach?',
    },
    options: [
      {
        id: 'a',
        pt: 'O loop deve ser controlado pelo campo response.stop_reason, deixando limites de iteração apenas como fallback de segurança',
        en: 'The loop should be driven by response.stop_reason, keeping iteration caps strictly as a safety fallback',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Task Statement 1.1 exige controle determinístico por stop_reason ("tool_use" vs "end_turn") e proíbe text-parsing como controle primário.',
          en: 'Correct. Task Statement 1.1 requires deterministic stop_reason control ("tool_use" vs "end_turn") instead of fragile text parsing.',
        },
      },
      {
        id: 'b',
        pt: 'O texto de parada deveria usar tags XML em minúsculas e reduzir max_iterations para três turnos',
        en: 'The stop string should use lowercase XML tags and reduce max_iterations down to three turns',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Continuar fazendo parsing de texto ou cortar iterações não corrige o anti-padrão.',
          en: 'Incorrect. Still relying on text parsing or cutting iteration caps does not fix the anti-pattern.',
        },
      },
      {
        id: 'c',
        pt: 'A Messages API exige que o cliente envie stop_reason="end_turn" no payload inicial da requisição',
        en: 'The Messages API requires the client to pass stop_reason="end_turn" inside the initial request payload',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. stop_reason é retornado pela API na resposta, não enviado pelo cliente.',
          en: 'Incorrect. stop_reason is returned by the API in the response, not sent by the client.',
        },
      },
      {
        id: 'd',
        pt: 'Loops agênticos devem sempre rodar em chamada única sem retornar blocos tool_result ao histórico',
        en: 'Agentic loops must always run in a single call without appending tool_result blocks to history',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Sem tool_result no histórico o agente não consegue observar resultados de ferramentas.',
          en: 'Incorrect. Without tool_result in history, the agent cannot observe tool outputs.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-F Exam Guide — Task Statement 1.1',
      url: 'https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/how-tool-use-works',
    },
    lessonId: 'ccar-l1',
  },
  {
    id: 'ccar-q2',
    trackId: 'ccar-f',
    domainId: 'ccar-d1',
    scenarioId: 'ccar-sc-3',
    taskCode: '1.3',
    selectCount: 2,
    difficulty: 'architect',
    prompt: {
      pt: 'No pipeline multi-agente de pesquisa, o coordenador não consegue invocar subagentes e os subagentes ignoram restrições definidas no turno inicial com o usuário. Quais DUAS correções são necessárias? (Selecione 2)',
      en: 'In the multi-agent research pipeline, the coordinator cannot invoke subagents and subagents ignore constraints established in the initial user turn. Which TWO fixes are required? (Select 2)',
    },
    options: [
      {
        id: 'a',
        pt: 'Incluir "Task" na lista allowedTools do agente coordenador para habilitar invocação de subagentes',
        en: 'Include "Task" in the coordinator agent’s allowedTools list to enable subagent spawning',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Task Statement 1.3: allowedTools do coordenador precisa listar "Task" explicitamente.',
          en: 'Correct. Task Statement 1.3: the coordinator’s allowedTools must explicitly include "Task".',
        },
      },
      {
        id: 'b',
        pt: 'Passar todas as restrições e contexto necessários explicitamente no prompt enviado a cada subagente',
        en: 'Pass all required constraints and context explicitly in the prompt sent to each subagent',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Subagentes têm contexto isolado e não herdam automaticamente a memória do coordenador.',
          en: 'Correct. Subagents run in isolated contexts and do not automatically inherit coordinator memory.',
        },
      },
      {
        id: 'c',
        pt: 'Desativar o isolamento de contexto nos parâmetros globais para compartilhar automaticamente todo o chat',
        en: 'Disable context isolation in global settings so every subagent automatically shares the full chat',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Subagentes são isolados por design para evitar poluição de contexto entre subtarefas.',
          en: 'Incorrect. Subagents are isolated by design to prevent context pollution across subtasks.',
        },
      },
      {
        id: 'd',
        pt: 'Substituir todos os subagentes por chamadas sequenciais sem nenhuma definição de escopo',
        en: 'Replace all subagents with sequential calls without providing any task scope definitions',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Pesquisa paralela é caso legítimo de hub-and-spoke quando o contexto é passado corretamente.',
          en: 'Incorrect. Parallel research is a legitimate hub-and-spoke use case when context is passed properly.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-F Exam Guide — Task Statement 1.3',
      url: 'https://github.com/anthropics/claude-agent-sdk-python',
    },
    lessonId: 'ccar-l1',
  },
  {
    id: 'ccar-q3',
    trackId: 'ccar-f',
    domainId: 'ccar-d2',
    scenarioId: 'ccar-sc-2',
    taskCode: '3.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Um tech lead salvou os padrões de código do monorepo em ~/.claude/CLAUDE.md, mas colegas que clonam o repositório não recebem essas regras no Claude Code. Por quê e como corrigir?',
      en: 'A tech lead saved monorepo coding standards in ~/.claude/CLAUDE.md, yet teammates cloning the repository do not receive those rules in Claude Code. Why, and how should it be fixed?',
    },
    options: [
      {
        id: 'a',
        pt: '~/.claude/CLAUDE.md tem escopo pessoal local; mova os padrões da equipe para ./CLAUDE.md e .claude/rules/ no Git',
        en: '~/.claude/CLAUDE.md is user-scoped and local; move team standards to ./CLAUDE.md and .claude/rules/ in Git',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Task Statement 3.1: somente arquivos no repositório são versionados e compartilhados pelo Git.',
          en: 'Correct. Task Statement 3.1: only repository-level files are version-controlled and shared via Git.',
        },
      },
      {
        id: 'b',
        pt: 'O Claude Code exige que o arquivo se chame README_CLAUDE.md na pasta raiz do sistema operacional',
        en: 'Claude Code requires the file to be named README_CLAUDE.md at the operating system root directory',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. O nome oficial é CLAUDE.md ou .claude/CLAUDE.md.',
          en: 'Incorrect. The official file name is CLAUDE.md or .claude/CLAUDE.md.',
        },
      },
      {
        id: 'c',
        pt: 'Arquivos CLAUDE.md só são lidos quando o usuário ativa manualmente o modo Plan Mode em cada execução',
        en: 'CLAUDE.md files are only read when the user manually toggles Plan Mode on every session',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. CLAUDE.md do repositório é carregado automaticamente no startup do Claude Code.',
          en: 'Incorrect. Repository CLAUDE.md is loaded automatically at Claude Code startup.',
        },
      },
      {
        id: 'd',
        pt: 'Diretivas @path importam automaticamente o diretório pessoal ~/.claude do tech lead para todos os clones',
        en: 'The @path directives automatically push the tech lead’s personal ~/.claude directory to all clones',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. @path importa arquivos relativos ao repositório/ambiente local, não sincroniza pasta pessoal remota.',
          en: 'Incorrect. @path resolves local/repo files and does not sync another user’s home directory.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-F Exam Guide — Task Statement 3.1 (Claude Code)',
      url: 'https://code.claude.com/docs/en/best-practices',
    },
    lessonId: 'ccar-l2',
  },
  {
    id: 'ccar-q4',
    trackId: 'ccar-f',
    domainId: 'ccar-d3',
    scenarioId: 'ccar-sc-5',
    taskCode: '4.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'O bot de code review em CI/CD foi instruído a "ser conservador", mas continua postando comentários triviais de estilo, causando colapso de confiança no time. Qual mudança no prompt resolve isso?',
      en: 'The CI/CD code review bot was instructed to "be conservative," yet keeps posting trivial style comments, causing developer trust collapse. Which prompt change fixes this?',
    },
    options: [
      {
        id: 'a',
        pt: 'Definir critérios categóricos explícitos de REPORT e SKIP separando bugs reais de preferências de estilo',
        en: 'Define explicit categorical REPORT and SKIP criteria separating real bugs from style preferences',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Task Statement 4.1: critérios binários explícitos superam instruções vagas de confiança.',
          en: 'Correct. Task Statement 4.1: explicit binary REPORT/SKIP rules outperform vague confidence directives.',
        },
      },
      {
        id: 'b',
        pt: 'Pedir ao modelo que só publique comentários se tiver noventa e nove por cento de certeza subjetiva',
        en: 'Ask the model to only post comments when it has ninety-nine percent subjective certainty',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Limiares probabilísticos em linguagem natural continuam inconsistentes.',
          en: 'Incorrect. Natural-language probability thresholds remain inconsistently calibrated.',
        },
      },
      {
        id: 'c',
        pt: 'Ocultar todos os diffs de código e enviar apenas as mensagens de commit para o bot revisar',
        en: 'Hide all code diffs and send only commit messages for the automated bot to review',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Sem o diff não é possível detectar bugs reais no código.',
          en: 'Incorrect. Without the code diff, the bot cannot detect actual code bugs.',
        },
      },
      {
        id: 'd',
        pt: 'Remover todas as instruções do sistema para que Claude decida livremente o que é importante',
        en: 'Remove all system instructions so Claude freely decides what is important in each PR',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Menos especificidade aumenta ainda mais a variabilidade dos comentários.',
          en: 'Incorrect. Less specificity increases comment noise even further.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-F Exam Guide — Task Statement 4.1',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
    },
    lessonId: 'ccar-l3',
  },
  {
    id: 'ccar-q5',
    trackId: 'ccar-f',
    domainId: 'ccar-d4',
    scenarioId: 'ccar-sc-4',
    taskCode: '2.1 & 2.2',
    selectCount: 2,
    difficulty: 'architect',
    prompt: {
      pt: 'A ferramenta interna conectou 48 tools MCP simultâneas e devolve stack traces completos nos erros, derrubando a precisão do agente. Quais DUAS melhorias resolvem ambos os problemas? (Selecione 2)',
      en: 'The internal tool connected 48 MCP tools simultaneously and returns raw stack traces on errors, degrading agent accuracy. Which TWO improvements solve both issues? (Select 2)',
    },
    options: [
      {
        id: 'a',
        pt: 'Reduzir e consolidar o conjunto de tools ativas com descrições distintas sem sobreposição funcional',
        en: 'Trim and consolidate active tools with distinct descriptions and zero functional overlap',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Mitiga o Tool Degradation Cliff e evita ambiguidade na escolha da ferramenta.',
          en: 'Correct. Mitigates the Tool Degradation Cliff and eliminates tool selection ambiguity.',
        },
      },
      {
        id: 'b',
        pt: 'Retornar erros MCP com isError: true categorizados (validation/transient/business/permission) sem stack traces crus',
        en: 'Return categorized MCP errors with isError: true (validation/transient/business/permission) without raw stack traces',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Task Statement 2.2: erros estruturados orientam recuperação sem poluir o contexto.',
          en: 'Correct. Task Statement 2.2: structured errors guide recovery without polluting the context window.',
        },
      },
      {
        id: 'c',
        pt: 'Duplicar cada ferramenta com nomes alternativos para aumentar a chance de acerto do modelo',
        en: 'Duplicate every tool under alias names to increase the probability of the model picking one',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Duplicar tools piora a sobreposição e agrava o penhasco de degradação.',
          en: 'Incorrect. Duplicating tools worsens overlap and deepens the degradation cliff.',
        },
      },
      {
        id: 'd',
        pt: 'Retornar isError: false em falhas de permissão para evitar que o agente tente outra abordagem',
        en: 'Return isError: false on permission failures so the agent does not attempt another approach',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Ocultar falhas com isError: false induz o modelo a achar que a operação teve sucesso.',
          en: 'Incorrect. Masking failures with isError: false misleads the model into thinking the call succeeded.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-F Exam Guide — Task Statements 2.1 & 2.2',
      url: 'https://www.anthropic.com/engineering/writing-tools-for-agents',
    },
    lessonId: 'ccar-l4',
  },
  {
    id: 'ccar-q6',
    trackId: 'ccar-f',
    domainId: 'ccar-d5',
    scenarioId: 'ccar-sc-1',
    taskCode: '5.1 & 5.2',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'No agente de suporte omnichannel, a sumarização automática apagou o número do pedido e o valor exato do reembolso após 15 turnos, enquanto consultas MCP retornam 40 campos de JSON irrelevantes. Qual combinação arquitetural corrige isso?',
      en: 'In the omnichannel support agent, automatic summarization erased the order ID and exact refund amount after 15 turns, while MCP queries return 40 irrelevant JSON fields. Which architectural combination fixes this?',
    },
    options: [
      {
        id: 'a',
        pt: 'Injetar um Case Facts Block não sumarizado a cada turno e podar os campos inúteis do JSON antes do histórico',
        en: 'Inject an unsummarized Case Facts Block every turn and prune irrelevant JSON fields before appending to history',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Task Statements 5.1 & 5.2: protege dados exatos contra sumarização progressiva e evita bloat/lost-in-the-middle.',
          en: 'Correct. Task Statements 5.1 & 5.2: protects exact facts from progressive summarization and prevents context bloat.',
        },
      },
      {
        id: 'b',
        pt: 'Executar sumarização progressiva a cada dois turnos incluindo todos os quarenta campos crus da API',
        en: 'Run progressive summarization every two turns while keeping all forty raw API fields in context',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Agrava tanto a perda de precisão quanto a poluição de tokens.',
          en: 'Incorrect. Worsens both fact loss and token pollution.',
        },
      },
      {
        id: 'c',
        pt: 'Pedir ao cliente que repita o número do pedido e o valor monetário antes de cada resposta do agente',
        en: 'Ask the customer to re-enter their order ID and refund amount before every single agent reply',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Quebra a experiência do usuário em um problema puramente de engenharia de contexto.',
          en: 'Incorrect. Breaks user experience for a purely context-engineering problem.',
        },
      },
      {
        id: 'd',
        pt: 'Substituir todas as ferramentas MCP de consulta por instruções estáticas fixas dentro do CLAUDE.md',
        en: 'Replace all MCP query tools with static hardcoded instructions inside CLAUDE.md',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Dados dinâmicos de pedidos não podem ser hardcoded em CLAUDE.md.',
          en: 'Incorrect. Dynamic order records cannot be hardcoded into CLAUDE.md.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Engineering — Effective Context Engineering for AI Agents',
      url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
    },
    lessonId: 'ccar-l5',
  },
];

export const CCAR_FLASHCARDS: Flashcard[] = [
  {
    id: 'ccar-fc-1',
    trackId: 'ccar-f',
    domainId: 'ccar-d1',
    front: {
      pt: 'Qual campo controla o encerramento de um loop agêntico na Messages API e qual é o papel de max_iterations?',
      en: 'Which field controls agentic loop termination in the Messages API, and what is max_iterations for?',
    },
    back: {
      pt: 'response.stop_reason ("tool_use" continua; "end_turn" encerra). max_iterations (ex.: 20) é apenas rede de segurança de fallback, nunca controle primário.',
      en: 'response.stop_reason ("tool_use" continues; "end_turn" stops). max_iterations is strictly a safety fallback.',
    },
    tag: 'CCAR-F D1 · 27%',
    sourceUrl: 'https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/how-tool-use-works',
  },
  {
    id: 'ccar-fc-2',
    trackId: 'ccar-f',
    domainId: 'ccar-d2',
    front: {
      pt: 'Qual a diferença de escopo entre ~/.claude/CLAUDE.md e ./CLAUDE.md?',
      en: 'What is the scoping difference between ~/.claude/CLAUDE.md and ./CLAUDE.md?',
    },
    back: {
      pt: '~/.claude/CLAUDE.md é pessoal e local (não vai para o Git). ./CLAUDE.md e .claude/rules/ são versionados no repositório e compartilhados com toda a equipe.',
      en: '~/.claude/CLAUDE.md is personal/local (not in Git). ./CLAUDE.md and .claude/rules/ are committed and shared across the team.',
    },
    tag: 'CCAR-F D2 · 20%',
    sourceUrl: 'https://code.claude.com/docs/en/best-practices',
  },
  {
    id: 'ccar-fc-3',
    trackId: 'ccar-f',
    domainId: 'ccar-d5',
    front: {
      pt: 'O que é a armadilha da sumarização progressiva e como o Case Facts Block a resolve?',
      en: 'What is the progressive summarization trap and how does the Case Facts Block solve it?',
    },
    back: {
      pt: 'Resumos sucessivos apagam IDs, valores exatos e datas. O Case Facts Block mantém esses fatos estruturados fora da sumarização e reinjetados em todo turno.',
      en: 'Successive summaries scrub exact IDs, amounts, and dates. The Case Facts Block keeps them unsummarized and injected every turn.',
    },
    tag: 'CCAR-F D5 · 15%',
    sourceUrl: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
  },
];

