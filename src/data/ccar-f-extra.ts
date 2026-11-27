import { Question } from '../types/certification';

export const CCAR_EXTRA_QUESTIONS: Question[] = [
  {
    id: 'ccar-q7',
    trackId: 'ccar-f',
    domainId: 'ccar-d3',
    scenarioId: 'ccar-sc-6',
    taskCode: '4.2',
    selectCount: 2,
    difficulty: 'architect',
    prompt: {
      pt: 'No pipeline de extração de faturas e laudos médicos para JSON estrito do ERP, valores numéricos às vezes chegam como string e campos ausentes no PDF estão sendo inventados pelo modelo. Quais DUAS decisões arquiteturais resolvem isso? (Selecione 2)',
      en: 'In the invoice and medical filing extraction pipeline outputting strict JSON for an ERP, numeric fields sometimes arrive as strings and missing fields in the PDF are fabricated by the model. Which TWO architectural decisions fix this? (Select 2)',
    },
    options: [
      {
        id: 'a',
        pt: 'Definir campos opcionais como nullable no JSON Schema e instruir explicitamente o retorno de null quando ausente',
        en: 'Define optional fields as nullable in the JSON Schema and explicitly instruct returning null when absent',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Schemas não-nullable forçam o modelo a inventar valores quando o dado não existe no documento.',
          en: 'Correct. Non-nullable schemas pressure the model into fabricating values when data is absent from the source.',
        },
      },
      {
        id: 'b',
        pt: 'Executar validação programática de schema (ex.: Zod/Pydantic) com loop de retry enviando o erro exato ao modelo',
        en: 'Run programmatic schema validation (e.g., Zod/Pydantic) with a retry loop feeding exact validation errors back',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Loop de validação + feedback estruturado do erro de tipo garante conformidade estrita antes do ERP.',
          en: 'Correct. Validation loop plus structured type-error feedback guarantees strict ERP compliance.',
        },
      },
      {
        id: 'c',
        pt: 'Remover todos os tipos numéricos do schema convertendo todos os campos do ERP para texto livre',
        en: 'Remove all numeric types from the schema by converting every ERP field into free-form text',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Quebra o contrato tipado exigido pelo ERP.',
          en: 'Incorrect. Breaks the typed contract required by the ERP.',
        },
      },
      {
        id: 'd',
        pt: 'Preencher campos ausentes com valores padrão fictícios como "0.01" ou "N/A" dentro do banco de produção',
        en: 'Backfill missing fields with synthetic defaults like "0.01" or "N/A" directly in the production database',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Valores sintéticos silenciosos corrompem auditoria financeira e médica.',
          en: 'Incorrect. Silent synthetic defaults corrupt financial and medical auditing.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-F Exam Guide — Task Statement 4.2 (Structured Output)',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
    },
    lessonId: 'ccar-l3',
  },
  {
    id: 'ccar-q8',
    trackId: 'ccar-f',
    domainId: 'ccar-d4',
    scenarioId: 'ccar-sc-4',
    taskCode: '2.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Em uma etapa determinística do fluxo de triagem, o arquiteto precisa garantir que Claude SEMPRE invoque a ferramenta extract_ticket_metadata na primeira chamada, sem responder apenas com texto. Qual configuração de tool_choice atende esse requisito?',
      en: 'In a deterministic triage step, the architect must guarantee Claude ALWAYS invokes the extract_ticket_metadata tool on the first call rather than replying with plain text. Which tool_choice setting satisfies this?',
    },
    options: [
      {
        id: 'a',
        pt: 'Configurar tool_choice com {"type": "tool", "name": "extract_ticket_metadata"} na chamada da API',
        en: 'Set tool_choice to {"type": "tool", "name": "extract_ticket_metadata"} in the API request',
        isCorrect: true,
        rationale: {
          pt: 'Correto. tool_choice específico força a invocação da ferramenta nomeada; "any" força alguma tool; "auto" deixa o modelo decidir.',
          en: 'Correct. Specific tool_choice forces the named tool; "any" forces some tool; "auto" lets the model decide.',
        },
      },
      {
        id: 'b',
        pt: 'Manter tool_choice="auto" e adicionar três pontos de exclamação na descrição da ferramenta',
        en: 'Keep tool_choice="auto" and add three exclamation marks inside the tool description',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. "auto" ainda permite resposta textual sem invocação da ferramenta.',
          en: 'Incorrect. "auto" still allows a text-only response without calling the tool.',
        },
      },
      {
        id: 'c',
        pt: 'Configurar tool_choice="none" para impedir que o modelo escolha outras ferramentas do catálogo',
        en: 'Set tool_choice="none" to prevent the model from picking other tools in the catalog',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. "none" proíbe o modelo de chamar qualquer ferramenta.',
          en: 'Incorrect. "none" prohibits the model from calling any tool.',
        },
      },
      {
        id: 'd',
        pt: 'Remover todas as mensagens de usuário deixando apenas a definição da ferramenta na requisição',
        en: 'Omit all user messages and send only the tool definition inside the API request',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Sem dados de entrada do ticket não há o que extrair e a API exige messages.',
          en: 'Incorrect. Without ticket input there is nothing to extract and the API requires messages.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Tool Choice Modes',
      url: 'https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/how-tool-use-works',
    },
    lessonId: 'ccar-l4',
  },
  {
    id: 'ccar-q9',
    trackId: 'ccar-f',
    domainId: 'ccar-d2',
    scenarioId: 'ccar-sc-2',
    taskCode: '3.2',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Um engenheiro vai usar o Claude Code para refatorar autenticação em 14 arquivos de produção com dependências cruzadas. Qual fluxo reduz mais o risco de edições parciais inconsistentes antes de alterar o código?',
      en: 'An engineer will use Claude Code to refactor authentication across 14 production files with cross-dependencies. Which workflow best reduces the risk of inconsistent partial edits before modifying code?',
    },
    options: [
      {
        id: 'a',
        pt: 'Iniciar em Plan Mode para mapear arquivos afetados e validar a estratégia antes de aplicar edições',
        en: 'Start in Plan Mode to map affected files and validate the strategy before applying edits',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Plan Mode separa exploração/planejamento da fase de escrita, evitando edições prematuras em refatorações amplas.',
          en: 'Correct. Plan Mode separates exploration/planning from editing, preventing premature changes in large refactors.',
        },
      },
      {
        id: 'b',
        pt: 'Executar edições cegas sem leitura prévia e rodar apenas o linter após modificar todos os arquivos',
        en: 'Run blind edits without prior reading and execute only the linter after modifying all files',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Linter não garante integridade arquitetural nem lógica entre 14 arquivos.',
          en: 'Incorrect. A linter does not verify cross-file architectural or business-logic integrity.',
        },
      },
      {
        id: 'c',
        pt: 'Apagar temporariamente a suíte de testes unitários para evitar falhas intermediárias durante a refatoração',
        en: 'Temporarily delete the unit test suite to avoid intermediate failures during refactoring',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Testes são a rede de segurança principal contra regressões.',
          en: 'Incorrect. Tests are the primary safety net against regressions.',
        },
      },
      {
        id: 'd',
        pt: 'Consolidar todos os catorze módulos em um único arquivo monolítico antes de começar a editar',
        en: 'Merge all fourteen modules into a single monolithic file before beginning any edits',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Destrói a modularidade do projeto sem justificativa.',
          en: 'Incorrect. Destroys project modularity with no justification.',
        },
      },
    ],
    officialSource: {
      title: 'Claude Code Best Practices — Plan Mode & Safe Refactoring',
      url: 'https://code.claude.com/docs/en/best-practices',
    },
    lessonId: 'ccar-l2',
  },
  {
    id: 'ccar-q10',
    trackId: 'ccar-f',
    domainId: 'ccar-d1',
    scenarioId: 'ccar-sc-1',
    taskCode: '1.2',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'No sistema multi-agente de pesquisa, um dos três subagentes falha com timeout externo após coletar metade das fontes. Como o agente coordenador deve tratar essa falha parcial?',
      en: 'In the multi-agent research system, one of three subagents fails with an external timeout after gathering half its sources. How should the coordinator agent handle this partial failure?',
    },
    options: [
      {
        id: 'a',
        pt: 'Receber o status estruturado da falha parcial, tentar fallback direcionado ou reportar lacuna explícita na síntese',
        en: 'Receive structured partial-failure status, attempt targeted fallback, or explicitly disclose the coverage gap',
        isCorrect: true,
        rationale: {
          pt: 'Correto. No padrão hub-and-spoke, o coordenador agrega resultados parciais com transparência em vez de silenciar falhas ou inventar fontes.',
          en: 'Correct. In hub-and-spoke, the coordinator aggregates partial results transparently instead of masking failures or fabricating sources.',
        },
      },
      {
        id: 'b',
        pt: 'Preencher as fontes faltantes usando conhecimento paramétrico sem informar o usuário da falha',
        en: 'Fill in missing sources using parametric knowledge without informing the user of the failure',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Ocultar falhas com preenchimento paramétrico introduz alucinações silenciosas.',
          en: 'Incorrect. Masking failures with parametric filler introduces silent hallucinations.',
        },
      },
      {
        id: 'c',
        pt: 'Descartar o trabalho bem-sucedido dos outros dois subagentes e travar a aplicação inteira',
        en: 'Discard the successful work from the other two subagents and crash the entire application',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Degradação graciosa preserva valor dos subagentes saudáveis.',
          en: 'Incorrect. Graceful degradation preserves value from healthy subagents.',
        },
      },
      {
        id: 'd',
        pt: 'Reiniciar infinitamente todos os três subagentes em loop sem limite de tentativas',
        en: 'Infinitely restart all three subagents in a loop without any retry limit',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Loops infinitos de retry esgotam orçamento e latência.',
          en: 'Incorrect. Unbounded retry loops exhaust budget and latency.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-F Exam Guide — Coordinator-Subagent Error Handling',
      url: 'https://www.anthropic.com/research/building-effective-agents',
    },
    lessonId: 'ccar-l1',
  },
  {
    id: 'ccar-q11',
    trackId: 'ccar-f',
    domainId: 'ccar-d4',
    scenarioId: 'ccar-sc-4',
    taskCode: '2.2',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Uma ferramenta MCP retorna erro porque o cliente solicitou cancelamento de um pedido já entregue há 45 dias (prazo máximo de política: 30 dias). Como classificar esse erro MCP para evitar retries inúteis pelo agente?',
      en: 'An MCP tool fails because the customer requested cancellation of an order delivered 45 days ago (policy limit: 30 days). How should this MCP error be classified to prevent futile agent retries?',
    },
    options: [
      {
        id: 'a',
        pt: 'isError: true com categoria "business" e retryable: false, orientando o agente a explicar a regra ou escalar',
        en: 'isError: true with category "business" and retryable: false, guiding the agent to explain the rule or escalate',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Erros de regra de negócio não são resolvidos tentando a mesma chamada novamente.',
          en: 'Correct. Business-rule errors cannot be resolved by retrying the same tool call.',
        },
      },
      {
        id: 'b',
        pt: 'isError: true com categoria "transient" e instrução para tentar novamente em dois segundos',
        en: 'isError: true with category "transient" and an instruction to retry in two seconds',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. "transient" induz o agente a repetir uma operação que sempre falhará pela política.',
          en: 'Incorrect. "transient" induces the agent to retry a call that will always fail policy.',
        },
      },
      {
        id: 'c',
        pt: 'isError: false com mensagem de texto vazia para que o modelo assuma cancelamento aprovado',
        en: 'isError: false with an empty text message so the model assumes cancellation succeeded',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Sinalizar sucesso falso corrompe o estado do atendimento.',
          en: 'Incorrect. Signaling false success corrupts support state.',
        },
      },
      {
        id: 'd',
        pt: 'isError: true com categoria "permission" pedindo ao cliente que faça login como administrador',
        en: 'isError: true with category "permission" asking the customer to log in as an administrator',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. O bloqueio é de regra de negócio (prazo de 30 dias), não de credencial administrativa.',
          en: 'Incorrect. The block is a business rule (30-day window), not missing admin credentials.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-F Exam Guide — Task Statement 2.2 (MCP Error Taxonomy)',
      url: 'https://modelcontextprotocol.io/specification',
    },
    lessonId: 'ccar-l4',
  },
  {
    id: 'ccar-q12',
    trackId: 'ccar-f',
    domainId: 'ccar-d5',
    scenarioId: 'ccar-sc-3',
    taskCode: '5.2',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Em um pipeline de pesquisa, consultas a uma API externa retornam documentos de 12.000 tokens cada, dos quais apenas o título, data e 2 parágrafos são relevantes. O contexto está enchendo rápido e causando o efeito "lost-in-the-middle". Qual solução aplicar?',
      en: 'In a research pipeline, external API queries return 12,000-token documents where only the title, date, and 2 paragraphs are relevant. The context fills rapidly and triggers the "lost-in-the-middle" effect. Which solution should be applied?',
    },
    options: [
      {
        id: 'a',
        pt: 'Podar e extrair apenas os campos/trechos relevantes na camada da tool antes de anexar ao histórico',
        en: 'Prune and extract only relevant fields/excerpts in the tool layer before appending to history',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Filtrar tool outputs antes da injeção no contexto evita poluição de tokens e preserva atenção do modelo.',
          en: 'Correct. Filtering tool outputs before context injection prevents token bloat and preserves model attention.',
        },
      },
      {
        id: 'b',
        pt: 'Anexar os doze mil tokens completos de cada chamada esperando o modelo ignorar o ruído sozinho',
        en: 'Append all twelve thousand raw tokens from every call expecting the model to ignore noise automatically',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Context rot e lost-in-the-middle degradam recall conforme o ruído cresce.',
          en: 'Incorrect. Context rot and lost-in-the-middle degrade recall as noise grows.',
        },
      },
      {
        id: 'c',
        pt: 'Remover a data e o título dos trechos retornados deixando apenas texto anônimo sem metadados',
        en: 'Strip the date and title from returned excerpts leaving only anonymous text without metadata',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Metadados de origem e data são essenciais para síntese confiável.',
          en: 'Incorrect. Source and date metadata are essential for trustworthy synthesis.',
        },
      },
      {
        id: 'd',
        pt: 'Limitar a pesquisa a uma única fonte total independentemente da pergunta do usuário',
        en: 'Cap research to a single source total regardless of the user query complexity',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Reduz artificialmente a cobertura da pesquisa em vez de corrigir a higiene do payload.',
          en: 'Incorrect. Artificially caps research coverage instead of fixing payload hygiene.',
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

