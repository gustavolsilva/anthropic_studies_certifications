import { Flashcard, Lesson, Question, Scenario } from '../types/certification';

export const CCDV_SCENARIOS: Scenario[] = [
  {
    id: 'ccdv-sc-1',
    trackId: 'ccdv-f',
    title: {
      pt: 'Cenário Dev 1: Plataforma SaaS de Análise Documental com Prompt Caching',
      en: 'Dev Scenario 1: Document Analysis SaaS with Prompt Caching',
    },
    context: {
      pt: 'Uma aplicação backend em TypeScript chama a Messages API para responder perguntas de usuários sobre um manual regulatório de 90.000 tokens e 12 definições de tools. O time sofre com latência alta (TTFT), erros 429 ocasionais e cache hit rate abaixo de 10%.',
      en: 'A TypeScript backend calls the Messages API to answer user questions over a 90,000-token regulatory manual and 12 tool definitions. The team faces high TTFT latency, occasional 429 errors, and a cache hit rate below 10%.',
    },
    architectureNotes: 'Cobre CCDV-F D1 (Integration 20%), D3 (Prompt/Context 15%) e D4 (Optimization 12%).',
  },
  {
    id: 'ccdv-sc-2',
    trackId: 'ccdv-f',
    title: {
      pt: 'Cenário Dev 2: Pipeline de Triagem com Agent SDK e Evals Automatizados',
      en: 'Dev Scenario 2: Triage Pipeline with Agent SDK and Automated Evals',
    },
    context: {
      pt: 'Engenheiros estão migrando um loop manual da Messages API para o Claude Agent SDK em Python, integrando ferramentas corporativas via MCP e um pipeline de testes de regressão no CI.',
      en: 'Engineers are migrating a manual Messages API loop to the Python Claude Agent SDK, integrating corporate tools via MCP and a CI regression eval pipeline.',
    },
    architectureNotes: 'Cobre CCDV-F D2 (Agents 17%), D5 (Evals 10%), D6 (Tools/MCP 10%) e D8 (Security 8%).',
  },
];

export const CCDV_LESSONS: Lesson[] = [
  {
    id: 'ccdv-l1',
    number: '0007',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d1',
    taskCode: '1.1',
    title: 'Messages API, Streaming SSE e Resiliência HTTP (429/529)',
    subtitle: 'Estruturando chamadas de produção com backoff exponencial, jitter e controle limpo de streaming (20% da prova).',
    durationMinutes: 14,
    keyTakeaways: [
      'A Messages API é stateless: sua aplicação é responsável por enviar o histórico completo de turns em messages[].',
      'Trate 429 (rate_limit_error) e 529 (overloaded_error) com exponential backoff + jitter e respeite o header Retry-After.',
      'Use streaming (stream=True) para reduzir percepção de latência (TTFT) em interfaces interativas e trate eventos content_block_delta.',
    ],
    sections: [
      {
        heading: '1. Ciclo Stateless & Resiliência de Rede',
        body: [
          'Diferente de sessões stateful gerenciadas no servidor, cada chamada client.messages.create recebe system, tools e a lista messages[] alternando user e assistant.',
          'Em picos de tráfego, retries imediatos em loop fechado agravam erros 429/529. O padrão oficial usa backoff exponencial com jitter e circuit breaker para cargas não críticas (ou Message Batches API com 50% de desconto para jobs assíncronos).',
        ],
      },
    ],
    codeExamples: [
      {
        title: 'Messages API — Streaming + Retry com Backoff (Python)',
        language: 'python',
        code: `import anthropic

client = anthropic.Anthropic(max_retries=4)  # SDK aplica backoff exponencial com jitter

with client.messages.stream(
    model="claude-sonnet-4-5",
    max_tokens=1024,
    system="Você é um assistente técnico objetivo.",
    messages=[{"role": "user", "content": "Explique tool_result em 3 linhas."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)`,
      },
    ],
    examTraps: [
      {
        trapTitle: 'Enviar chamadas em lote síncronas dentro de loop sem backoff para processamento noturno',
        wrongAssumption: 'A API sempre absorve rajadas arbitrárias sem rate limit ou custo extra.',
        correctArchitecture: 'Para workloads assíncronos tolerantes a latência (até 24h), usar Message Batches API reduz custo e evita pressão de rate limit em tempo real.',
      },
    ],
    microQuiz: [
      {
        id: 'ccdv-l1-q1',
        prompt: 'Um serviço recebe HTTP 429 e 529 durante picos de uso na Messages API. Qual prática de engenharia resolve isso corretamente?',
        options: [
          'Aplicar backoff exponencial com jitter respeitando o cabeçalho Retry-After',
          'Reenviar a mesma requisição imediatamente em loop até obter HTTP 200',
          'Aumentar o parâmetro max_tokens para reduzir o total de chamadas HTTP',
          'Remover o campo system prompt para diminuir a latência de autenticação',
        ],
        correctIndex: 0,
        explanation: 'Backoff exponencial com jitter e respeito ao Retry-After evita thundering herd e permite recuperação limpa sob 429/529.',
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Messages API & Rate Limits',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
      section: 'API Integration & Retries',
    },
    relatedTerms: ['Prompt Caching & Cache Invalidation'],
  },
  {
    id: 'ccdv-l2',
    number: '0008',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d3',
    taskCode: '3.1 & 4.1',
    title: 'Prompt Caching, Prefill, XML Semântico e Invalidação de Cache',
    subtitle: 'Como estruturar prefixos estáveis para economizar até 90% em tokens de entrada e evitar invalidação acidental (27% combinados D3+D4).',
    durationMinutes: 15,
    keyTakeaways: [
      'A ordem dos blocos importa: tools → system → messages. Coloque todo conteúdo estático antes de qualquer variável dinâmica (como timestamp atual ou ID de sessão).',
      'Alterar o modelo, modificar definições de tools ou injetar texto variável no topo do system prompt invalida 100% do cache.',
      'Use tags XML semânticas (<instructions>, <context>, <examples>) para separar claramente diretivas de dados.',
    ],
    sections: [
      {
        heading: '1. Por que o Cache Hit Rate Cai em Produção',
        body: [
          'O erro mais cobrado em CCDV-F e CCDV-P é colocar uma variável dinâmica (ex.: "Data/hora atual: 2026-11-27 10:31:02" ou "Usuário: João") no INÍCIO do system prompt, antes do manual de 90.000 tokens.',
          'Como o Prompt Caching funciona por correspondência exata de prefixo, um único byte alterado no início invalida todo o restante do prefixo.',
        ],
      },
    ],
    codeExamples: [
      {
        title: 'Ordem Correta para Cache Hit Máximo',
        language: 'typescript',
        code: `const response = await client.messages.create({
  model: "claude-sonnet-4-5",
  max_tokens: 1024,
  system: [
    {
      type: "text",
      text: LARGE_STATIC_REGULATORY_MANUAL, // Estático primeiro!
      cache_control: { type: "ephemeral" },
    },
  ],
  messages: [
    {
      role: "user",
      // Variáveis dinâmicas (data, user_id, pergunta) vão DEPOIS do prefixo cacheado
      content: \`<metadata>user_id=\${userId}</metadata>\\n<question>\${question}</question>\`,
    },
  ],
});`,
      },
    ],
    examTraps: [
      {
        trapTitle: 'Inserir timestamp ou nome do usuário no topo do system prompt cacheado',
        wrongAssumption: 'Achar que o cache ignora pequenas diferenças no início do prompt.',
        correctArchitecture: 'O cache exige prefixo idêntico byte-a-byte. Todo dado dinâmico deve ficar após o breakpoint cache_control.',
      },
    ],
    microQuiz: [
      {
        id: 'ccdv-l2-q1',
        prompt: 'Um app envia um manual de 80k tokens com cache_control, mas o hit rate é quase zero porque injeta o ID do usuário na primeira linha do system prompt. Como corrigir?',
        options: [
          'Mover o ID do usuário para depois do bloco estático cacheado na mensagem',
          'Remover o campo cache_control e diminuir max_tokens pela metade',
          'Alternar entre Haiku e Opus a cada turno dentro da mesma sessão',
          'Converter todo o manual estático para formato de imagem PNG anexada',
        ],
        correctIndex: 0,
        explanation: 'Manter o prefixo 100% estático e colocar dados dinâmicos após o breakpoint garante cache hits consistentes.',
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Prompt Caching & Tool Use with Prompt Caching',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
      section: 'Structuring Cached Prefixes',
    },
    relatedTerms: ['Prompt Caching & Cache Invalidation'],
  },
  {
    id: 'ccdv-l3',
    number: '0009',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d2',
    taskCode: '2.1',
    title: 'Claude Agent SDK, Lifecycle Hooks e In-Process MCP',
    subtitle: 'Automatizando loops agênticos com PreToolUse, PostToolUse e servidores MCP em memória (17% da prova).',
    durationMinutes: 13,
    keyTakeaways: [
      'O Agent SDK encapsula o loop agêntico, execução de tools e gestão de contexto usados no Claude Code.',
      'Lifecycle hooks (PreToolUse, PostToolUse, PostToolUseFailure, UserPromptSubmit) aplicam guardrails determinísticos e auditoria fora do modelo.',
      'Servidores MCP in-process (create_sdk_mcp_server) eliminam overhead de IPC para lógica de negócio local.',
    ],
    sections: [
      {
        heading: '1. Agent SDK vs. Messages API Manual',
        body: [
          'Na Messages API crua, você escreve o while loop checando stop_reason, despacha cada tool_use e devolve tool_result. No Claude Agent SDK, o runtime gerencia o loop iterativo enquanto você governa fronteiras via allowedTools e hooks determinísticos.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Colocar bloqueio de segurança crítico apenas no system prompt em vez de usar PreToolUse hook',
        wrongAssumption: 'Instruções em linguagem natural garantem 100% de bloqueio contra comandos destrutivos.',
        correctArchitecture: 'Políticas de segurança e autorização devem ser enforçadas deterministicamente no código do hook PreToolUse.',
      },
    ],
    microQuiz: [
      {
        id: 'ccdv-l3-q1',
        prompt: 'Em um agente construído com o Claude Agent SDK, qual mecanismo garante deterministicamente que nenhuma chamada de ferramenta execute uma query SQL DELETE?',
        options: [
          'Um hook PreToolUse que inspeciona os argumentos e bloqueia a execução',
          'Uma frase em letras maiúsculas no final do prompt inicial do usuário',
          'Aumento do parâmetro de temperatura do modelo para reduzir criatividade',
          'Remoção do campo description na definição da ferramenta de banco',
        ],
        correctIndex: 0,
        explanation: 'Hooks PreToolUse interceptam a chamada antes da execução no runtime, garantindo bloqueio determinístico fora do modelo.',
      },
    ],
    officialSource: {
      title: 'GitHub — anthropics/claude-agent-sdk-python',
      url: 'https://github.com/anthropics/claude-agent-sdk-python',
      section: 'Hooks & In-Process MCP',
    },
    relatedTerms: ['Subagent Context Isolation & Task Tool'],
  },
  {
    id: 'ccdv-l4',
    number: '0010',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d5',
    taskCode: '5.1 & 8.1',
    title: 'Evals Automatizados, Debugging de Traces e Segurança em Runtime',
    subtitle: 'Combinando assertions baseadas em código com LLM-as-a-Judge e defesa em camadas (18% combinados D5+D8).',
    durationMinutes: 12,
    keyTakeaways: [
      'Use assertions determinísticas (JSON válido, regex, presença de campos) antes de recorrer a LLM-as-a-Judge.',
      'Calibre juízes LLM contra um golden dataset rotulado por humanos para evitar viés de posição e verbosidade.',
      'Nunca exponha API keys no frontend, valide outputs antes de executar ações e sanitize dados externos.',
    ],
    sections: [
      {
        heading: '1. Pirâmide de Evals no CI',
        body: [
          'Antes de promover uma mudança de prompt ou troca de modelo, rode a suíte de regressão: (1) testes determinísticos rápidos de schema e regras de negócio, (2) LLM-as-a-judge com rubrica explícita para qualidade semântica, e (3) análise de traces de erro.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Usar o mesmo prompt sem golden dataset e confiar em "olhômetro" em 3 exemplos',
        wrongAssumption: 'Testar manualmente 3 casos no playground garante ausência de regressão.',
        correctArchitecture: 'Manter golden test set versionado cobrindo casos comuns e de borda com execução automatizada.',
      },
    ],
    microQuiz: [
      {
        id: 'ccdv-l4-q1',
        prompt: 'Qual abordagem é mais confiável para validar no CI se uma atualização de prompt quebrou a extração de campos obrigatórios em JSON?',
        options: [
          'Rodar validação determinística de JSON Schema sobre um golden dataset versionado',
          'Ler manualmente duas respostas novas no console antes de fazer o deploy',
          'Perguntar ao próprio modelo na mesma conversa se o prompt ficou melhor',
          'Aumentar max_tokens para evitar qualquer truncamento ocasional de chaves',
        ],
        correctIndex: 0,
        explanation: 'Validação determinística (schema/assertions) sobre um golden dataset versionado detecta regressões objetivamente no CI.',
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Prompt Engineering & Evaluation',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
      section: 'Testing & Evals',
    },
    relatedTerms: ['Categorical REPORT / SKIP Criteria'],
  },
];

export const CCDV_QUESTIONS: Question[] = [
  {
    id: 'ccdv-q1',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d4',
    scenarioId: 'ccdv-sc-1',
    taskCode: '4.1',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'Na plataforma SaaS de análise documental, o manual de 90.000 tokens está marcado com cache_control: { type: "ephemeral" }, mas o sistema injeta o timestamp exato do request e o user_id na primeira linha do system prompt antes do manual. Por que o cache hit rate está abaixo de 10%?',
      en: 'In the document analysis SaaS platform, the 90,000-token manual is marked with cache_control: { type: "ephemeral" }, but the system injects the exact request timestamp and user_id on the first line of the system prompt before the manual. Why is the cache hit rate below 10%?',
    },
    options: [
      {
        id: 'a',
        pt: 'Alterar bytes no início do prefixo invalida toda a correspondência de cache subsequente',
        en: 'Changing bytes at the start of the prefix invalidates all subsequent cache matching',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Prompt Caching compara prefixos exatos do início ao fim; variáveis dinâmicas devem ir após o bloco cacheado.',
          en: 'Correct. Prompt Caching matches exact prefixes from the start; dynamic variables must appear after the cached block.',
        },
      },
      {
        id: 'b',
        pt: 'Manuais acima de cinquenta mil tokens excedem o limite máximo suportado pelo cache',
        en: 'Manuals above fifty thousand tokens exceed the maximum limit supported by caching',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Prefixos longos como 90k tokens são justamente onde Prompt Caching traz maior economia.',
          en: 'Incorrect. Large prefixes like 90k tokens are precisely where Prompt Caching yields the greatest savings.',
        },
      },
      {
        id: 'c',
        pt: 'O uso de doze definições de tools desativa automaticamente o recurso de cache efêmero',
        en: 'Including twelve tool definitions automatically disables the ephemeral caching feature',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Tools podem inclusive ser cacheadas em conjunto desde que permaneçam estáveis.',
          en: 'Incorrect. Tools can be cached alongside system prompts as long as their definitions remain stable.',
        },
      },
      {
        id: 'd',
        pt: 'Requisições em TypeScript exigem streaming desativado para gravar entradas no cache',
        en: 'TypeScript requests require streaming to be disabled in order to write cache entries',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Prompt Caching funciona normalmente com streaming habilitado.',
          en: 'Incorrect. Prompt Caching works normally with streaming enabled.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Prompt Caching',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
    },
    lessonId: 'ccdv-l2',
  },
  {
    id: 'ccdv-q2',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d1',
    scenarioId: 'ccdv-sc-1',
    taskCode: '1.1',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'Para melhorar a experiência visual enquanto reduz erros 429 em picos na Messages API, quais ajustes devem ser combinados no cliente backend?',
      en: 'To improve perceived responsiveness while mitigating 429 errors during traffic spikes on the Messages API, which backend client adjustments should be combined?',
    },
    options: [
      {
        id: 'a',
        pt: 'Habilitar streaming para menor TTFT e implementar backoff exponencial com jitter nos retries',
        en: 'Enable streaming for lower TTFT and implement exponential backoff with jitter on retries',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Streaming reduz tempo até o primeiro token na UI e backoff exponencial com jitter absorve picos 429/529.',
          en: 'Correct. Streaming lowers UI time-to-first-token while exponential backoff with jitter handles 429/529 spikes cleanly.',
        },
      },
      {
        id: 'b',
        pt: 'Desabilitar streaming para aguardar o payload inteiro e tentar novamente sem intervalo',
        en: 'Disable streaming to wait for the full payload and retry immediately with zero delay',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Retries sem delay pioram o rate limit e desabilitar streaming piora a latência percebida.',
          en: 'Incorrect. Zero-delay retries worsen rate limiting and disabling streaming hurts perceived latency.',
        },
      },
      {
        id: 'c',
        pt: 'Trocar o modelo para Opus em cada tentativa com erro 429 sem aguardar cooldown',
        en: 'Switch the model to Opus on every 429 error response without waiting for cooldown',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Trocar para Opus aumenta custo e invalida o cache do prefixo da sessão.',
          en: 'Incorrect. Switching to Opus raises cost and invalidates the session prompt cache.',
        },
      },
      {
        id: 'd',
        pt: 'Mover a chave de API para o navegador do usuário distribuindo o limite por IP',
        en: 'Move the API key into the user browser to distribute rate limits across client IPs',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Expor API keys no frontend é uma falha grave de segurança.',
          en: 'Incorrect. Exposing API keys in frontend code is a critical security vulnerability.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Messages API Streaming & Rate Limits',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
    },
    lessonId: 'ccdv-l1',
  },
  {
    id: 'ccdv-q3',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d2',
    scenarioId: 'ccdv-sc-2',
    taskCode: '2.1',
    selectCount: 2,
    difficulty: 'applied',
    prompt: {
      pt: 'Ao migrar para o Claude Agent SDK em Python, a equipe precisa garantir que nenhuma ferramenta execute ações destrutivas em produção e reduzir a latência de IPC para regras de negócio locais. Quais DUAS práticas atendem esses requisitos? (Selecione 2)',
      en: 'When migrating to the Python Claude Agent SDK, the team must guarantee no tool executes destructive production actions and reduce IPC overhead for local business logic. Which TWO practices satisfy these requirements? (Select 2)',
    },
    options: [
      {
        id: 'a',
        pt: 'Implementar um hook PreToolUse para validar argumentos e bloquear operações proibidas deterministicamente',
        en: 'Implement a PreToolUse hook to validate arguments and deterministically block forbidden operations',
        isCorrect: true,
        rationale: {
          pt: 'Correto. PreToolUse impõe políticas de segurança no runtime antes da execução da ferramenta.',
          en: 'Correct. PreToolUse enforces runtime security policies deterministically prior to tool execution.',
        },
      },
      {
        id: 'b',
        pt: 'Usar um servidor MCP in-process via create_sdk_mcp_server para expor lógica local sem IPC',
        en: 'Use an in-process MCP server via create_sdk_mcp_server to expose local logic without IPC',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Servidores MCP in-process no Agent SDK eliminam overhead de subprocesso/IPC.',
          en: 'Correct. In-process MCP servers in the Agent SDK eliminate subprocess/IPC overhead.',
        },
      },
      {
        id: 'c',
        pt: 'Confiar apenas em uma instrução negativa no system prompt pedindo cuidado ao agente',
        en: 'Rely solely on a negative instruction in the system prompt asking the agent to be careful',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Prompting isolado não é garantia determinística de segurança em produção.',
          en: 'Incorrect. Prompting alone is not a deterministic production security guarantee.',
        },
      },
      {
        id: 'd',
        pt: 'Aumentar o limite máximo de tokens de saída para evitar chamadas intermediárias de ferramentas',
        en: 'Increase the max_tokens output limit to prevent intermediate tool calls from running',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. max_tokens não impede nem governa segurança de tool calls.',
          en: 'Incorrect. max_tokens neither prevents nor governs tool call security.',
        },
      },
    ],
    officialSource: {
      title: 'GitHub — claude-agent-sdk-python (Hooks & In-Process MCP)',
      url: 'https://github.com/anthropics/claude-agent-sdk-python',
    },
    lessonId: 'ccdv-l3',
  },
];

export const CCDV_FLASHCARDS: Flashcard[] = [
  {
    id: 'ccdv-fc-1',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d3',
    front: {
      pt: 'Qual é a ordem de prefixo avaliada pelo Prompt Caching na Messages API?',
      en: 'What prefix order does Prompt Caching evaluate in the Messages API?',
    },
    back: {
      pt: 'tools → system → messages. Coloque definições estáticas primeiro e dados dinâmicos (user_id, timestamps, pergunta) após o breakpoint cache_control.',
      en: 'tools → system → messages. Place static definitions first and dynamic variables after the cache_control breakpoint.',
    },
    tag: 'CCDV-F D3/D4 · 27%',
    sourceUrl: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
  },
  {
    id: 'ccdv-fc-2',
    trackId: 'ccdv-f',
    domainId: 'ccdv-d2',
    front: {
      pt: 'Para que servem PreToolUse e PostToolUse no Claude Agent SDK?',
      en: 'What are PreToolUse and PostToolUse used for in the Claude Agent SDK?',
    },
    back: {
      pt: 'Hooks determinísticos de ciclo de vida: PreToolUse valida/bloqueia permissões antes da execução; PostToolUse registra auditoria, métricas ou transforma resultados.',
      en: 'Deterministic lifecycle hooks: PreToolUse validates/blocks permissions before execution; PostToolUse handles auditing, metrics, or result shaping.',
    },
    tag: 'CCDV-F D2 · 17%',
    sourceUrl: 'https://github.com/anthropics/claude-agent-sdk-python',
  },
];

