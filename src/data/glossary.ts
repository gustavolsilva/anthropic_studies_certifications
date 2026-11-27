import { GlossaryTerm } from '../types/certification';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'gl-4d',
    term: '4D AI Fluency Framework',
    category: 'Governance',
    tracks: ['ccao-f', 'ccar-p'],
    definition:
      'Modelo oficial da Anthropic para colaboração eficaz e responsável: Delegation (decidir o que delegar), Description (especificar a tarefa), Discernment (avaliar criticamente a saída) e Diligence (assumir responsabilidade ética e factual).',
    examTip: 'Na CCAO-F, Discernment e Diligence aparecem ligados a revisão factual e HITL antes de publicar decisões.',
    sourceUrl: 'https://academy.claude.com',
  },
  {
    id: 'gl-stop-reason',
    term: 'stop_reason (tool_use vs end_turn)',
    category: 'Architecture',
    tracks: ['ccdv-f', 'ccar-f', 'ccdv-p'],
    definition:
      'Campo estruturado da resposta da Messages API que indica por que o modelo parou de gerar: "tool_use" exige executar ferramentas e retornar tool_result; "end_turn" sinaliza resposta final concluída.',
    examTip: 'Armadilha clássica da CCAR-F: nunca encerre um loop agêntico fazendo parsing de texto da resposta ou usando max_iterations como controle primário.',
    sourceUrl: 'https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/how-tool-use-works',
  },
  {
    id: 'gl-is-error',
    term: 'MCP isError Flag & Error Taxonomy',
    category: 'MCP & Tools',
    tracks: ['ccdv-f', 'ccar-f', 'ccdv-p'],
    definition:
      'Sinalizador booleano no resultado de uma tool MCP (isError: true) acompanhado de mensagem estruturada distinguindo erros transientes, de validação, de regra de negócio ou de permissão.',
    examTip: 'Permite que o agente corrija argumentos ou peça escalação em vez de entrar em loop infinito ou quebrar a execução.',
    sourceUrl: 'https://modelcontextprotocol.io/specification',
  },
  {
    id: 'gl-claude-md',
    term: 'CLAUDE.md Hierarchy',
    category: 'Claude Code',
    tracks: ['ccdv-f', 'ccar-f', 'ccar-p'],
    definition:
      'Sistema de memória e instruções em 3 níveis do Claude Code: User (~/.claude/CLAUDE.md, local e pessoal), Project (./CLAUDE.md ou .claude/CLAUDE.md, versionado no Git) e Directory (subpacotes), além de @imports e .claude/rules/.',
    examTip: 'Armadilha da CCAR-F: regras colocadas em ~/.claude/CLAUDE.md NÃO propagam para colegas que clonam o repositório.',
    sourceUrl: 'https://code.claude.com/docs/en/best-practices',
  },
  {
    id: 'gl-task-tool',
    term: 'Subagent Context Isolation & Task Tool',
    category: 'Architecture',
    tracks: ['ccar-f', 'ccdv-p'],
    definition:
      'No Claude Agent SDK, subagentes iniciam em janela de contexto isolada e não herdam automaticamente o histórico do agente coordenador. A lista allowedTools do coordenador deve incluir "Task" para invocá-los.',
    examTip: 'Sempre passe fatos essenciais explicitamente no prompt de delegação ao subagente.',
    sourceUrl: 'https://github.com/anthropics/claude-agent-sdk-python',
  },
  {
    id: 'gl-case-facts',
    term: 'Case Facts Block Pattern',
    category: 'Prompting',
    tracks: ['ccar-f', 'ccdv-f', 'ccar-p'],
    definition:
      'Bloco estruturado e não sumarizado (IDs, valores monetários, datas, restrições exatas) reinjetado continuamente em sessões longas para evitar perda de dados exatos causada por sumarização progressiva.',
    examTip: 'Responde diretamente ao Task Statement 5.1 da CCAR-F sobre preservação de precisão em interações longas.',
    sourceUrl: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
  },
  {
    id: 'gl-report-skip',
    term: 'Categorical REPORT / SKIP Criteria',
    category: 'Prompting',
    tracks: ['ccar-f', 'ccdv-f'],
    definition:
      'Critérios binários e observáveis de inclusão/exclusão (o que reportar e o que ignorar) que substituem instruções vagas como "seja conservador" ou "reporte apenas alta confiança".',
    examTip: 'Evita o colapso de confiança causado por excesso de falsos positivos em revisões de código ou extrações.',
    sourceUrl: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
  },
  {
    id: 'gl-prompt-caching',
    term: 'Prompt Caching & Cache Invalidation',
    category: 'API & SDK',
    tracks: ['ccdv-f', 'ccdv-p', 'ccar-p'],
    definition:
      'Mecanismo que armazena prefixos estáticos longos (system prompt, definições de tools, documentos base) para reduzir custo e latência (TTFT). Alterar modelo, ordem de tools ou prefixo invalida o cache.',
    examTip: 'Mantenha blocos estáticos no topo da requisição e evite alternar modelos no meio da mesma sessão cacheada.',
    sourceUrl: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
  },
  {
    id: 'gl-tool-cliff',
    term: 'Tool Degradation Cliff',
    category: 'MCP & Tools',
    tracks: ['ccar-f', 'ccdv-p'],
    definition:
      'Queda mensurável de precisão na seleção de ferramentas e aumento de custo de tokens quando dezenas de definições de tools ou servidores MCP ociosos são carregados simultaneamente no contexto.',
    examTip: 'Prefira escopos enxutos, descrições sem sobreposição ou descoberta dinâmica em vez de expor 40+ tools de uma vez.',
    sourceUrl: 'https://www.anthropic.com/engineering/writing-tools-for-agents',
  },
  {
    id: 'gl-bigger-hammer',
    term: 'Workflow vs. Agent ("Bigger Hammer" Anti-Pattern)',
    category: 'Architecture',
    tracks: ['ccar-f', 'ccdv-p', 'ccar-p'],
    definition:
      'Princípio de Building Effective Agents: usar workflows determinísticos (prompt chaining, routing, parallelization) quando os passos são conhecidos, reservando agentes autônomos para problemas abertos.',
    examTip: 'Em provas Architect, escolher um agente autônomo caro para um pipeline fixo de 3 passos é considerado over-engineering.',
    sourceUrl: 'https://www.anthropic.com/research/building-effective-agents',
  },
];

