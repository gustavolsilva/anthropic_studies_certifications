import { Question } from '../types/certification';

export const PRO_EXTRA_QUESTIONS: Question[] = [
  {
    id: 'ccdvp-q2',
    trackId: 'ccdv-p',
    domainId: 'ccdvp-d1',
    scenarioId: 'ccdvp-sc-1',
    taskCode: '1.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Em um sistema RAG corporativo de códigos de erro técnicos (ex.: "ERR_4092_TLS"), a busca vetorial pura por embeddings está falhando em encontrar documentos contendo o código exato. Qual melhoria de arquitetura resolve isso?',
      en: 'In an enterprise RAG system for technical error codes (e.g., "ERR_4092_TLS"), pure dense vector search fails to retrieve documents containing the exact code. Which architectural improvement resolves this?',
    },
    options: [
      {
        id: 'a',
        pt: 'Implementar busca híbrida combinando BM25 lexical + embeddings vetoriais seguida de reranking',
        en: 'Implement hybrid search combining lexical BM25 + vector embeddings followed by reranking',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Códigos exatos, SKUs e identificadores exigem correspondência lexical (BM25) combinada com busca semântica e reranking.',
          en: 'Correct. Exact codes, SKUs, and IDs require lexical matching (BM25) combined with semantic search and reranking.',
        },
      },
      {
        id: 'b',
        pt: 'Aumentar o tamanho dos chunks para vinte mil tokens para incluir todo o manual em cada resultado',
        en: 'Increase chunk size to twenty thousand tokens to include the entire manual in every result',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Chunks gigantes diluem relevância e pioram precisão de recuperação.',
          en: 'Incorrect. Oversized chunks dilute relevance and degrade retrieval precision.',
        },
      },
      {
        id: 'c',
        pt: 'Substituir o banco vetorial por ordenação alfabética simples de nomes de arquivo',
        en: 'Replace the vector database with simple alphabetical sorting of file names',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Perde toda busca semântica e lexical de conteúdo.',
          en: 'Incorrect. Loses both semantic and lexical content search.',
        },
      },
      {
        id: 'd',
        pt: 'Remover a etapa de recuperação e pedir que Claude memorize todos os códigos internos da empresa',
        en: 'Remove retrieval entirely and ask Claude to memorize all internal company error codes',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Códigos proprietários atualizados dinamicamente precisam de RAG atualizado.',
          en: 'Incorrect. Dynamically updated proprietary codes require live RAG.',
        },
      },
    ],
    officialSource: {
      title: 'CCDV-P Exam Guide — Domain 1 (Hybrid RAG)',
      url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
    },
    lessonId: 'ccdvp-l1',
  },
  {
    id: 'ccdvp-q3',
    trackId: 'ccdv-p',
    domainId: 'ccdvp-d4',
    scenarioId: 'ccdvp-sc-1',
    taskCode: '4.1',
    selectCount: 2,
    difficulty: 'architect',
    prompt: {
      pt: 'Ao avaliar pares de respostas com um juiz LLM-as-a-Judge, a equipe nota que o juiz escolhe a Opção A em 74% das vezes independentemente da qualidade real. Quais DUAS medidas mitigam esse viés? (Selecione 2)',
      en: 'When evaluating pairwise responses with an LLM-as-a-Judge, the team notices the judge picks Option A 74% of the time regardless of actual quality. Which TWO measures mitigate this bias? (Select 2)',
    },
    options: [
      {
        id: 'a',
        pt: 'Executar avaliação com troca de ordem (position swapping) e descartar ou investigar empates inconsistentes',
        en: 'Run position-swapping evaluation and flag or discard order-inconsistent judgments',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Position swapping neutraliza position bias clássico em juízes LLM.',
          en: 'Correct. Position swapping neutralizes classic position bias in LLM judges.',
        },
      },
      {
        id: 'b',
        pt: 'Calibrar a rubrica do juiz contra um golden dataset anotado por humanos medindo concordância',
        en: 'Calibrate the judge rubric against a human-annotated golden dataset measuring agreement',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Calibração contínua contra humanos garante alinhamento real com critérios de qualidade.',
          en: 'Correct. Continuous human-benchmark calibration ensures real alignment with quality criteria.',
        },
      },
      {
        id: 'c',
        pt: 'Colocar sempre a resposta do modelo novo na posição A para acelerar a aprovação no pipeline',
        en: 'Always place the new model’s response in position A to speed up pipeline approvals',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Explora o viés em vez de corrigi-lo, invalidando o QA.',
          en: 'Incorrect. Exploits the bias rather than fixing it, invalidating QA.',
        },
      },
      {
        id: 'd',
        pt: 'Remover a rubrica de critérios para permitir julgamento puramente intuitivo pelo juiz',
        en: 'Remove the scoring rubric to allow purely intuitive judgment by the LLM judge',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Sem rubrica explícita a variância e os vieses aumentam.',
          en: 'Incorrect. Removing explicit rubrics increases variance and bias.',
        },
      },
    ],
    officialSource: {
      title: 'CCDV-P Exam Guide — Domain 4 (Evaluation Engineering)',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
    },
    lessonId: 'ccdv-l4',
  },
  {
    id: 'ccdvp-q4',
    trackId: 'ccdv-p',
    domainId: 'ccdvp-d6',
    scenarioId: 'ccdvp-sc-1',
    taskCode: '6.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Após um deploy, a taxa de falha de um agente subiu de 1% para 18% em produção. Como isolar rapidamente se a causa raiz foi regressão de prompt, alteração no schema de uma tool MCP ou drift nos dados de entrada?',
      en: 'After a deployment, an agent failure rate jumped from 1% to 18% in production. How do you rapidly isolate whether the root cause was a prompt regression, an MCP tool schema change, or input data drift?',
    },
    options: [
      {
        id: 'a',
        pt: 'Executar replay determinístico dos traces de falha comparando versões de prompt, payloads de tool e coortes',
        en: 'Run deterministic replay of failing traces comparing prompt versions, tool payloads, and input cohorts',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Correlação de versões em traces OpenTelemetry + replay isola exatamente qual camada mudou.',
          en: 'Correct. Version correlation in OpenTelemetry traces plus replay isolates which layer regressed.',
        },
      },
      {
        id: 'b',
        pt: 'Desativar todos os logs de produção temporariamente para reduzir carga enquanto reescreve o prompt inteiro',
        en: 'Temporarily disable all production logs to reduce overhead while rewriting the entire prompt',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Apagar telemetria durante incidente elimina visibilidade de causa raiz.',
          en: 'Incorrect. Disabling telemetry during an incident destroys root-cause visibility.',
        },
      },
      {
        id: 'c',
        pt: 'Trocar imediatamente de fornecedor de nuvem sem inspecionar os spans de erro das ferramentas',
        en: 'Immediately switch cloud providers without inspecting the failing tool error spans',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Mudança de infraestrutura sem diagnóstico não corrige schema ou regressão de prompt.',
          en: 'Incorrect. Infrastructure switching without diagnosis fails to fix schema or prompt regressions.',
        },
      },
      {
        id: 'd',
        pt: 'Aumentar o timeout global para dez minutos esperando que as chamadas falhas se resolvam sozinhas',
        en: 'Increase global timeout to ten minutes hoping failing calls resolve on their own',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Apenas mascara e piora o impacto em latência e recursos.',
          en: 'Incorrect. Only masks and worsens latency and resource exhaustion.',
        },
      },
    ],
    officialSource: {
      title: 'CCDV-P Exam Guide — Domain 6 (Debugging & Incident Response)',
      url: 'https://www.anthropic.com/research/building-effective-agents',
    },
    lessonId: 'ccdvp-l1',
  },
  {
    id: 'ccdvp-q5',
    trackId: 'ccdv-p',
    domainId: 'ccdvp-d8',
    scenarioId: 'ccdvp-sc-1',
    taskCode: '8.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'Um serviço de alta escala tem 85% de prefixo comum cacheável, mas está sofrendo custo elevado e latência alta (TTFT). Qual métrica e ação combinadas atacam diretamente esse gargalo?',
      en: 'A high-scale service has an 85% cacheable shared prefix, yet suffers from high cost and slow TTFT latency. Which metric and action directly target this bottleneck?',
    },
    options: [
      {
        id: 'a',
        pt: 'Monitorar cache_read_input_tokens, fixar ordem estável tools→system e rotear tarefas simples para Haiku',
        en: 'Monitor cache_read_input_tokens, enforce stable tools→system order, and route simple tasks to Haiku',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Medir cache_read_input_tokens confirma cache hits e roteamento por tier otimiza custo/latência em escala.',
          en: 'Correct. Tracking cache_read_input_tokens verifies cache hits while tier routing optimizes scale cost/latency.',
        },
      },
      {
        id: 'b',
        pt: 'Injetar um UUID único aleatório no início de cada system prompt para rastrear requisições no cache',
        en: 'Inject a random unique UUID at the start of every system prompt to trace requests in cache',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. UUID no topo destrói 100% do cache hit rate.',
          en: 'Incorrect. A leading UUID destroys 100% of cache hit rate.',
        },
      },
      {
        id: 'c',
        pt: 'Rotear todas as chamadas simples de classificação para Opus com extended thinking no máximo',
        en: 'Route all simple classification calls to Opus with maximum extended thinking budget',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Multiplica latência e custo desnecessariamente.',
          en: 'Incorrect. Multiplies latency and cost unnecessarily.',
        },
      },
      {
        id: 'd',
        pt: 'Desabilitar streaming e Prompt Caching para simplificar o cálculo de tokens na fatura',
        en: 'Disable streaming and Prompt Caching to simplify token accounting on the monthly bill',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Piora tanto TTFT quanto custo por requisição.',
          en: 'Incorrect. Worsens both TTFT and per-request cost.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Prompt Caching & Cost Optimization',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching',
    },
    lessonId: 'ccdv-l2',
  },
  {
    id: 'ccarp-q2',
    trackId: 'ccar-p',
    domainId: 'ccarp-d1',
    scenarioId: 'ccarp-sc-1',
    taskCode: '1.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'O banco multinacional exige que todo tráfego para Claude permaneça dentro de rede privada VPC na AWS Europa com controle granular via IAM. Qual opção de implantação atende esses requisitos?',
      en: 'The multinational bank requires all Claude traffic to remain inside a private AWS Europe VPC with granular IAM access controls. Which deployment option satisfies these requirements?',
    },
    options: [
      {
        id: 'a',
        pt: 'Implantar Claude via Amazon Bedrock na região europeia com AWS PrivateLink e políticas IAM',
        en: 'Deploy Claude via Amazon Bedrock in the EU region with AWS PrivateLink and IAM policies',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Amazon Bedrock oferece residência regional na UE, PrivateLink e IAM nativo.',
          en: 'Correct. Amazon Bedrock provides EU regional residency, PrivateLink, and native IAM.',
        },
      },
      {
        id: 'b',
        pt: 'Distribuir chaves pessoais da API pública diretamente nos notebooks dos analistas de crédito',
        en: 'Distribute personal public API keys directly onto credit analysts’ local laptops',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Viola isolamento VPC, IAM e governança bancária.',
          en: 'Incorrect. Violates VPC isolation, IAM, and banking governance.',
        },
      },
      {
        id: 'c',
        pt: 'Utilizar exclusivamente o plano gratuito web sem controles de rede privada ou auditoria',
        en: 'Use exclusively the free web chat tier without private networking or audit controls',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Não atende requisitos regulatórios nem integração programática.',
          en: 'Incorrect. Fails regulatory and programmatic integration requirements.',
        },
      },
      {
        id: 'd',
        pt: 'Replicar os dados dos clientes em servidores públicos fora da Europa antes de chamar o modelo',
        en: 'Replicate customer data onto public servers outside Europe before calling the model',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Viola explicitamente a exigência de residência de dados na UE.',
          en: 'Incorrect. Explicitly violates EU data residency requirements.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Claude with Amazon Bedrock',
      url: 'https://anthropic.skilljar.com',
    },
    lessonId: 'ccarp-l1',
  },
  {
    id: 'ccarp-q3',
    trackId: 'ccar-p',
    domainId: 'ccarp-d4',
    scenarioId: 'ccarp-sc-1',
    taskCode: '4.1',
    selectCount: 2,
    difficulty: 'architect',
    prompt: {
      pt: 'Na arquitetura de crédito, o comitê de risco exige menor privilégio nas ferramentas do agente e proteção contra ações destrutivas ou retenção indevida de dados. Quais DUAS medidas atendem à governança? (Selecione 2)',
      en: 'In the credit architecture, the risk committee mandates least privilege on agent tools and protection against destructive actions or improper data retention. Which TWO measures satisfy governance? (Select 2)',
    },
    options: [
      {
        id: 'a',
        pt: 'Conceder escopo somente leitura às tools de consulta e exigir aprovação HITL para mutações críticas',
        en: 'Grant read-only scopes to query tools and require HITL approval for critical mutations',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Princípio do menor privilégio + gate humano em ações irreversíveis.',
          en: 'Correct. Least privilege plus human gate on irreversible actions.',
        },
      },
      {
        id: 'b',
        pt: 'Configurar política contratual de zero retenção de dados e logs auditáveis com mascaramento de PII',
        en: 'Configure contractual zero data retention and auditable logs with PII masking',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Atende compliance bancário sem vazar PII em telemetria.',
          en: 'Correct. Satisfies banking compliance without leaking PII in telemetry.',
        },
      },
      {
        id: 'c',
        pt: 'Dar permissão de administrador global ao agente para evitar erros de autorização em runtime',
        en: 'Grant global admin permissions to the agent to prevent runtime authorization errors',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Viola frontalmente o princípio de menor privilégio.',
          en: 'Incorrect. Directly violates least privilege.',
        },
      },
      {
        id: 'd',
        pt: 'Gravar prompts completos com dados bancários não mascarados em logs públicos para facilitar debug',
        en: 'Store unmasked bank data prompts in public logs to simplify developer debugging',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Expõe PII e viola políticas de retenção/privacidade.',
          en: 'Incorrect. Exposes PII and violates retention/privacy policies.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-P Exam Guide — Governance, Safety & Risk Management',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccarp-l1',
  },
  {
    id: 'ccarp-q4',
    trackId: 'ccar-p',
    domainId: 'ccarp-d5',
    scenarioId: 'ccarp-sc-1',
    taskCode: '5.1',
    selectCount: 1,
    difficulty: 'architect',
    prompt: {
      pt: 'A diretoria executiva pergunta por que o projeto de IA precisa de um orçamento contínuo para golden datasets e revisão humana, argumentando que "depois do lançamento o modelo funciona sozinho". Como um arquiteto CCAR-P deve responder?',
      en: 'Executive leadership asks why the AI project needs an ongoing budget for golden datasets and human review, arguing that "after launch the model runs on its own." How should a CCAR-P architect respond?',
    },
    options: [
      {
        id: 'a',
        pt: 'Explicar a natureza probabilística, risco de data/policy drift e como evals contínuos protegem SLAs e ROI',
        en: 'Explain probabilistic behavior, data/policy drift risk, and how continuous evals protect SLAs and ROI',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Task Statement 5.1: traduzir limites probabilísticos e manutenção de qualidade em proteção mensurável de negócio.',
          en: 'Correct. Task Statement 5.1: translate probabilistic limits and quality maintenance into measurable business protection.',
        },
      },
      {
        id: 'b',
        pt: 'Garantir à diretoria que modelos de linguagem têm 100% de determinismo após a primeira semana',
        en: 'Assure leadership that language models achieve 100% determinism after the first week in production',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Prometer determinismo absoluto em LLMs é tecnicamente falso e cria risco de confiança.',
          en: 'Incorrect. Promising absolute determinism in LLMs is technically false and creates trust risk.',
        },
      },
      {
        id: 'c',
        pt: 'Concordar em eliminar toda avaliação pós-lançamento para aprovar o projeto mais rápido no comitê',
        en: 'Agree to cut all post-launch evaluation to get faster committee sign-off on the project',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Lançar sistemas críticos sem monitoramento contínuo gera falhas silenciosas.',
          en: 'Incorrect. Shipping critical systems without continuous monitoring leads to silent failures.',
        },
      },
      {
        id: 'd',
        pt: 'Transferir a responsabilidade de auditoria técnica integralmente para os clientes finais do banco',
        en: 'Shift full technical auditing responsibility onto the bank’s end customers',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Inaceitável em termos de governança e reputação.',
          en: 'Incorrect. Unacceptable for governance and reputation.',
        },
      },
    ],
    officialSource: {
      title: 'CCAR-P Exam Guide — Stakeholder Communication & Lifecycle',
      url: 'https://www.anthropic.com/research/building-effective-agents',
    },
    lessonId: 'ccarp-l1',
  },
];

