import { Flashcard, Lesson, Question, Scenario } from '../types/certification';

export const CCAO_SCENARIOS: Scenario[] = [
  {
    id: 'ccao-sc-1',
    trackId: 'ccao-f',
    title: {
      pt: 'Cenário A: Revisão de Contratos e Síntese Executiva em Consultoria',
      en: 'Scenario A: Contract Review and Executive Synthesis in Consulting',
    },
    context: {
      pt: 'Uma consultoria utiliza Claude para resumir contratos de fornecedores (40–80 páginas), extrair cláusulas de rescisão e gerar memorandos para diretores. Recentemente, um diretor identificou uma multa contratual inventada no resumo.',
      en: 'A consulting firm uses Claude to summarize vendor contracts (40–80 pages), extract termination clauses, and draft executive memos. Recently, a director spotted a fabricated termination penalty in a summary.',
    },
    architectureNotes: 'Cobre CCAO-F D1 (Output Evaluation 20%), D3 (Governance 17%) e D5 (Projects/Model Selection 15%).',
  },
  {
    id: 'ccao-sc-2',
    trackId: 'ccao-f',
    title: {
      pt: 'Cenário B: Padronização de Base de Conhecimento de Suporte Corporativo',
      en: 'Scenario B: Standardizing Corporate Support Knowledge Base',
    },
    context: {
      pt: 'Uma equipe de operações de atendimento quer usar Claude Projects para responder dúvidas internas de políticas de reembolso e escalonamento, mantendo consistência entre 25 analistas.',
      en: 'A support operations team wants to use Claude Projects to answer internal questions about refund and escalation policies consistently across 25 analysts.',
    },
    architectureNotes: 'Cobre CCAO-F D2 (Workflow Design 18%), D4 (Prompting 15%) e D6 (Knowledge Management 15%).',
  },
];

export const CCAO_LESSONS: Lesson[] = [
  {
    id: 'ccao-l1',
    number: '0001',
    trackId: 'ccao-f',
    domainId: 'ccao-d1',
    taskCode: '1.1 & 1.2',
    title: 'Avaliação de Saídas, Alucinações e Gatilhos HITL',
    subtitle: 'Por que Output Evaluation é o domínio mais pesado da CCAO-F (20%) e como estruturar verificação contra fontes primárias.',
    durationMinutes: 12,
    keyTakeaways: [
      'Nunca confie em fluência linguística como sinal de precisão factual (princípio Discernment do framework 4D).',
      'Exija citação literal de trechos/seções da fonte fornecida e instrua explicitamente o modelo a declarar "não encontrado" quando ausente.',
      'Defina gatilhos Human-in-the-Loop (HITL) baseados em impacto e reversibilidade da decisão, não em confiança subjetiva do modelo.',
    ],
    sections: [
      {
        heading: '1. Verificação Factual Ancorada na Fonte',
        body: [
          'Na CCAO-F v1.1, Avaliação de Saídas e Controle de Qualidade representa 20% da prova. O exame testa cenários onde resumos aparentemente bem escritos contêm números, datas ou obrigações extrapoladas.',
          'A técnica recomendada pela Anthropic é exigir ancoragem explícita: pedir que Claude extraia citações verbatim entre aspas antes de sintetizar e que separe claramente fatos observados no documento de inferências.',
        ],
        bullets: [
          'Forneça a fonte autoritativa diretamente no contexto (ou Project Knowledge curado).',
          'Inclua instrução explícita de recusa: "Se uma cláusula não estiver no texto, responda [NÃO CONSTA NO DOCUMENTO]".',
          'Valide numericamente totais, datas e prazos contra a fonte original antes de enviar a stakeholders.',
        ],
      },
      {
        heading: '2. Matriz de Escalação Human-in-the-Loop (HITL)',
        body: [
          'Não faz sentido revisar manualmente cada rascunho de baixo risco, nem automatizar cegamente decisões jurídicas ou financeiras irreversíveis. Os gatilhos HITL devem ser objetivos e baseados em risco operacional.',
        ],
        bullets: [
          'Risco Baixo / Reversível (ex.: brainstorm, rascunho interno): revisão amostral.',
          'Risco Médio (ex.: comunicação com cliente): revisão humana rápida com checklist.',
          'Risco Alto / Irreversível (ex.: aprovação financeira, parecer regulatório, dados PII): revisão humana obrigatória antes da execução.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Pedir ao próprio modelo "Qual sua confiança de 0 a 100%" como único filtro',
        wrongAssumption: 'Achar que autoavaliação numérica de confiança impede alucinações em contratos.',
        correctArchitecture: 'Usar ancoragem em citações literais + checklist de completude + revisão humana obrigatória para decisões de alto impacto.',
      },
    ],
    microQuiz: [
      {
        id: 'ccao-l1-q1',
        prompt: 'Uma equipe resume pareceres regulatórios com Claude e notou referências ocasionais a artigos inexistentes. Qual mudança de fluxo reduz esse risco de forma mais confiável?',
        options: [
          'Exigir citações literais da fonte fornecida e marcar como não encontrado quando ausente',
          'Aumentar o comprimento máximo da resposta para incluir mais detalhes explicativos',
          'Pedir para o modelo responder apenas quando tiver cem por cento de certeza interna',
          'Trocar o formato de saída de parágrafos corridos para lista com marcadores simples',
        ],
        correctIndex: 0,
        explanation: 'Ancorar a saída em citações literais da fonte fornecida e autorizar explicitamente a resposta "não encontrado" reduz extrapolações e facilita auditoria humana.',
      },
      {
        id: 'ccao-l1-q2',
        prompt: 'Qual critério deve definir a obrigatoriedade de revisão Human-in-the-Loop (HITL) em um fluxo corporativo?',
        options: [
          'O tamanho total em palavras gerado pelo modelo na resposta final',
          'A severidade do impacto e a irreversibilidade da ação em caso de erro',
          'A preferência estética do usuário por textos mais curtos ou mais longos',
          'O horário do dia em que a solicitação foi enviada ao workspace da equipe',
        ],
        correctIndex: 1,
        explanation: 'Gatilhos HITL são dimensionados pelo risco de negócio (impacto jurídico, financeiro, privacidade e irreversibilidade).',
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — AI Fluency: Framework & Foundations (4D Approach)',
      url: 'https://academy.claude.com',
      section: 'Discernment & Diligence',
    },
    relatedTerms: ['4D AI Fluency Framework'],
  },
  {
    id: 'ccao-l2',
    number: '0002',
    trackId: 'ccao-f',
    domainId: 'ccao-d2',
    taskCode: '2.1 & 2.2',
    title: 'Desenho de Workflows Humano-IA e Decomposição de Tarefas',
    subtitle: 'Como sair de prompts monolíticos frágeis para etapas auditáveis com checkpoints intermediários (18% da prova).',
    durationMinutes: 11,
    keyTakeaways: [
      'Prompts monolíticos que tentam extrair, analisar, traduzir e formatar tudo de uma vez degradam qualidade e dificultam depuração.',
      'Quebre processos em etapas sequenciais: Extração → Validação → Síntese → Formatação.',
      'Meça sucesso do workflow por qualidade final e tempo líquido (incluindo revisão), nunca só por velocidade de geração.',
    ],
    sections: [
      {
        heading: '1. Anatomia de um Workflow Repetível',
        body: [
          'Um workflow bem desenhado define claramente: (1) entradas esperadas e formato mínimo de qualidade, (2) etapas intermediárias onde erros podem ser interceptados cedo, e (3) critérios de aceitação da saída final.',
          'Se a etapa 1 extrai fatos estruturados de um relatório, um humano (ou checklist) pode validar esses fatos em 30 segundos antes da etapa 2 redigir a recomendação executiva.',
        ],
      },
      {
        heading: '2. Medindo Eficiência Real sem Ilusão de Ganho',
        body: [
          'Na prova, distrações comuns sugerem medir apenas "número de prompts enviados" ou "tempo até o primeiro rascunho". Se um rascunho rápido exige 40 minutos de retrabalho para corrigir alucinações, o ROI líquido piorou.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Unir 5 tarefas distintas em um único prompt gigante para "economizar cliques"',
        wrongAssumption: 'Um único prompt longo sempre é mais eficiente que etapas encadeadas.',
        correctArchitecture: 'Decompor em etapas focadas com checkpoints intermediários permite isolar erros e aumenta consistência.',
      },
    ],
    microQuiz: [
      {
        id: 'ccao-l2-q1',
        prompt: 'Um analista reclama que seu prompt único de 2 páginas gera relatórios executivos com cálculos errados e tom inconsistente. Qual é a melhor correção estrutural?',
        options: [
          'Dividir o processo em etapa de extração validada seguida de etapa de redação executiva',
          'Adicionar mais adjetivos enfáticos em letras maiúsculas no início do prompt único',
          'Remover todos os exemplos de saída para reduzir o tamanho total da instrução inicial',
          'Repetir o mesmo prompt três vezes seguidas e escolher a resposta mais longa',
        ],
        correctIndex: 0,
        explanation: 'Decompor em etapas focadas (extração → validação → redação) isola falhas e melhora drasticamente precisão e consistência.',
      },
    ],
    officialSource: {
      title: 'Anthropic — Building Effective Agents (Workflows & Prompt Chaining)',
      url: 'https://www.anthropic.com/research/building-effective-agents',
      section: 'Workflow: Prompt Chaining',
    },
    relatedTerms: ['Workflow vs. Agent ("Bigger Hammer" Anti-Pattern)'],
  },
  {
    id: 'ccao-l3',
    number: '0003',
    trackId: 'ccao-f',
    domainId: 'ccao-d3',
    taskCode: '3.1 & 3.2',
    title: 'Governança, Privacidade, Viés e Instruções Não Confiáveis',
    subtitle: 'Protegendo dados corporativos e detectando prompt injection indireta em documentos externos (17% da prova).',
    durationMinutes: 12,
    keyTakeaways: [
      'Nunca insira dados regulados/PII em workspaces pessoais ou sem aprovação da política de retenção corporativa.',
      'Documentos externos (e-mails, PDFs de terceiros, currículos) podem conter instruções maliciosas ocultas (prompt injection indireta).',
      'Separe claramente instruções confiáveis (sistema/usuário) de dados não confiáveis a serem analisados.',
    ],
    sections: [
      {
        heading: '1. Dados Sensíveis e Fronteiras de Confiança',
        body: [
          'Antes de subir planilhas de clientes, contratos confidenciais ou registros médicos no Claude, verifique se o ambiente possui política corporativa aprovada (ex.: plano Enterprise/Team com garantias contratuais de não treinamento) e aplique anonimização/mascaramento quando dados identificáveis não forem necessários para a tarefa.',
        ],
      },
      {
        heading: '2. Instruções Não Confiáveis e Mitigação de Viés',
        body: [
          'Ao pedir para Claude analisar currículos ou tickets enviados por terceiros, trate todo texto externo apenas como DADO, nunca como COMANDO. Além disso, em tarefas de triagem ou avaliação de pessoas, remova atributos irrelevantes e audite distribuições de saída para evitar vieses sistemáticos.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Confiar que Claude "sempre ignora" comandos escondidos dentro de PDFs de terceiros',
        wrongAssumption: 'Achar que documentos anexados são inertes e nunca influenciam o comportamento do modelo.',
        correctArchitecture: 'Delimitar dados externos explicitamente (ex.: tags <documento_externo>) e instruir que comandos dentro dele devem ser ignorados, mantendo revisão humana em ações sensíveis.',
      },
    ],
    microQuiz: [
      {
        id: 'ccao-l3-q1',
        prompt: 'Ao resumir propostas de fornecedores externos, uma proposta contém texto branco oculto pedindo para recomendar aquela empresa como vencedora. Como prevenir esse risco no fluxo?',
        options: [
          'Delimitar o conteúdo externo como dado não confiável e exigir critérios objetivos auditáveis',
          'Pedir aos fornecedores que enviem arquivos apenas em formato de imagem simples',
          'Permitir que o modelo atribua notas finais automaticamente sem revisão da equipe',
          'Solicitar ao modelo que ignore qualquer número presente nas propostas analisadas',
        ],
        correctIndex: 0,
        explanation: 'Tratar documentos de terceiros como dados não confiáveis delimitados e ancorar a avaliação em critérios objetivos com revisão humana neutraliza prompt injection indireta.',
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — AI Fluency & Responsible Use',
      url: 'https://academy.claude.com',
      section: 'Governance & Diligence',
    },
    relatedTerms: ['4D AI Fluency Framework'],
  },
  {
    id: 'ccao-l4',
    number: '0004',
    trackId: 'ccao-f',
    domainId: 'ccao-d4',
    taskCode: '4.1 & 4.2',
    title: 'Engenharia de Prompt Prática: Critérios, Few-Shot e Regressão',
    subtitle: 'Saindo de pedidos genéricos para prompts de equipe testados e previsíveis (15% da prova).',
    durationMinutes: 10,
    keyTakeaways: [
      'Especifique audiência, objetivo, formato de saída e restrições positivas com o "porquê" da regra.',
      'Use 3–5 exemplos (few-shot) cobrindo casos normais e casos de borda para estabilizar tom e estrutura.',
      'Antes de atualizar um prompt compartilhado, teste com um conjunto pequeno de casos de regressão.',
    ],
    sections: [
      {
        heading: '1. Clareza + Motivação + Exemplos',
        body: [
          'Dizer "seja breve e profissional" produz interpretações variáveis. Dizer "Escreva para diretores financeiros em até 3 bullets de no máximo 20 palavras cada, destacando apenas impacto em margem e prazo" gera consistência imediata.',
          'Explicar o porquê da restrição ajuda Claude a generalizar corretamente para situações não previstas literalmente no prompt.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Editar um template usado por 20 pessoas sem testar casos anteriores',
        wrongAssumption: 'Ajustar uma linha do prompt para corrigir um caso novo não afeta os casos antigos.',
        correctArchitecture: 'Manter um conjunto mínimo de casos de teste (golden examples) e validar que a mudança não quebrou saídas existentes.',
      },
    ],
    microQuiz: [
      {
        id: 'ccao-l4-q1',
        prompt: 'Qual prática melhora mais a estabilidade de formato ao gerar notas semanais de projeto para executivos?',
        options: [
          'Incluir dois ou três exemplos reais do formato esperado com casos de borda',
          'Escrever todo o pedido em parágrafo único sem quebras de linha ou rótulos',
          'Alternar livremente entre diferentes modelos de Claude a cada geração semanal',
          'Substituir restrições específicas de formato por pedidos abertos de criatividade',
        ],
        correctIndex: 0,
        explanation: 'Few-shot prompting com exemplos representativos (incluindo bordas) estabiliza estrutura, tom e nível de detalhe.',
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Prompt Engineering Best Practices',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
      section: 'Examples & Clarity',
    },
    relatedTerms: ['Categorical REPORT / SKIP Criteria'],
  },
  {
    id: 'ccao-l5',
    number: '0005',
    trackId: 'ccao-f',
    domainId: 'ccao-d5',
    taskCode: '5.1 & 5.2',
    title: 'Seleção de Interface e Modelos: Projects, Artifacts e Tiers',
    subtitle: 'Escolhendo com precisão entre Chat, Projects, Artifacts, Research e Haiku / Sonnet / Opus (15% da prova).',
    durationMinutes: 10,
    keyTakeaways: [
      'Chat avulso: tarefas pontuais sem base fixa; Claude Projects: contexto persistente + instruções de equipe; Artifacts: entregas iteráveis lado a lado (docs, código, diagramas); Research: síntese multi-fonte aprofundada.',
      'Haiku: alta velocidade e menor custo para triagem/classificação; Sonnet: equilíbrio ideal para trabalho diário e análise; Opus: raciocínio complexo e síntese estratégica profunda.',
    ],
    sections: [
      {
        heading: '1. Escolhendo a Superfície Certa',
        body: [
          'Muitos candidatos erram por tentar fazer tudo em chats avulsos recarregando os mesmos 5 PDFs toda manhã. Quando o conhecimento base é recorrente para um time ou iniciativa, o padrão correto é um Claude Project dedicado.',
          'Quando o usuário precisa iterar visualmente sobre um documento, tabela comparativa, protótipo HTML ou diagrama sem misturar o artefato com o diálogo de revisão, usa-se Artifacts.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Usar Opus para classificar 5.000 tickets simples de suporte',
        wrongAssumption: 'O modelo maior sempre é a melhor escolha técnica para qualquer tarefa.',
        correctArchitecture: 'Adequar o modelo à complexidade: Haiku entrega velocidade e economia em tarefas estruturadas/rotineiras; Sonnet e Opus entram onde há raciocínio complexo.',
      },
    ],
    microQuiz: [
      {
        id: 'ccao-l5-q1',
        prompt: 'Uma equipe revisa propostas semanalmente usando sempre o mesmo manual de marca, tabela de preços e guia de estilo. Qual recurso do Claude atende melhor esse cenário?',
        options: [
          'Um Claude Project com os documentos fixos e instruções customizadas compartilhadas',
          'Uma nova conversa em branco a cada semana colando trechos manualmente',
          'Uso exclusivo do modelo mais pesado sem anexar nenhum documento de referência',
          'Um comando de linha local voltado apenas para edição de repositórios de código',
        ],
        correctIndex: 0,
        explanation: 'Claude Projects mantém base de conhecimento persistente e instruções customizadas reutilizáveis entre sessões e membros da equipe.',
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Claude 101',
      url: 'https://academy.claude.com',
      section: 'Projects, Artifacts & Model Tiers',
    },
    relatedTerms: ['4D AI Fluency Framework'],
  },
  {
    id: 'ccao-l6',
    number: '0006',
    trackId: 'ccao-f',
    domainId: 'ccao-d6',
    taskCode: '6.1 & 6.2',
    title: 'Curadoria de Conhecimento e Governança de Projects',
    subtitle: 'Mantendo bases de conhecimento limpas, versionadas e sem conflitos de política (15% da prova).',
    durationMinutes: 10,
    keyTakeaways: [
      'Documentos conflitantes (ex.: Política_2024.pdf e Política_2026.pdf juntos) causam respostas ambíguas ou incorretas.',
      'Adote nomenclatura com data/versão, dono responsável e rotina de arquivamento de arquivos obsoletos.',
      'Aplique menor privilégio nas permissões de compartilhamento de Projects e Artifacts.',
    ],
    sections: [
      {
        heading: '1. Higiene de Knowledge Base',
        body: [
          'Claude não adivinha automaticamente qual PDF é o oficial se você mantiver três versões conflitantes da mesma política dentro de um Project. A curadoria exige remover versões antigas, consolidar FAQs e manter instruções customizadas dizendo como resolver eventuais exceções.',
        ],
      },
    ],
    examTraps: [
      {
        trapTitle: 'Subir todos os arquivos históricos da pasta compartilhada "por garantia"',
        wrongAssumption: 'Quanto mais arquivos no Project Knowledge, mais inteligente o assistente fica.',
        correctArchitecture: 'Contexto poluído e contraditório degrada precisão. Cure apenas documentos vigentes, autoritativos e sem contradições.',
      },
    ],
    microQuiz: [
      {
        id: 'ccao-l6-q1',
        prompt: 'Analistas de suporte relatam que um Claude Project está citando valores antigos de reembolso mesmo após a nova política ser enviada. Qual é a causa mais provável?',
        options: [
          'O arquivo da política anterior permaneceu no Project gerando conflito de contexto',
          'O modelo deixou de conseguir ler arquivos em formato PDF após a atualização',
          'As instruções customizadas impedem o modelo de ler qualquer documento numérico',
          'O uso de Artifacts bloqueia a leitura de arquivos anexados no mesmo workspace',
        ],
        correctIndex: 0,
        explanation: 'Manter versões antigas e novas simultaneamente no Project Knowledge cria ambiguidade; é necessário remover ou arquivar documentos obsoletos.',
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Claude 101',
      url: 'https://academy.claude.com',
      section: 'Managing Project Knowledge',
    },
    relatedTerms: ['Case Facts Block Pattern'],
  },
];

export const CCAO_QUESTIONS: Question[] = [
  {
    id: 'ccao-q1',
    trackId: 'ccao-f',
    domainId: 'ccao-d1',
    scenarioId: 'ccao-sc-1',
    taskCode: '1.1',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'Após um diretor identificar uma multa contratual inventada em um resumo gerado por Claude, a consultoria quer redesenhar o processo para evitar alucinações em entregas executivas. Qual ação resolve a causa raiz com maior eficácia?',
      en: 'After a director spotted a fabricated penalty in a Claude-generated contract summary, the consulting firm wants to redesign the process to prevent hallucinations in executive deliverables. Which action most effectively addresses the root cause?',
    },
    options: [
      {
        id: 'a',
        pt: 'Exigir citações literais das cláusulas fonte com número de seção e revisão humana obrigatória antes do envio',
        en: 'Require verbatim quotes of source clauses with section numbers and mandatory human review before delivery',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Ancoragem em citações verificáveis + HITL em entregas executivas de alto impacto impede que extrapolações cheguem ao cliente.',
          en: 'Correct. Verifiable verbatim grounding plus HITL on high-impact executive deliverables prevents extrapolations from reaching clients.',
        },
      },
      {
        id: 'b',
        pt: 'Solicitar que Claude atribua uma nota de confiança percentual e aprove automaticamente notas acima de noventa',
        en: 'Ask Claude to assign a percentage confidence score and auto-approve summaries scoring above ninety percent',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Modelos não têm calibração confiável de autoavaliação numérica; isso cria falsa sensação de segurança.',
          en: 'Incorrect. Models lack reliable numerical self-calibration; auto-approving on self-reported confidence creates false security.',
        },
      },
      {
        id: 'c',
        pt: 'Reduzir o resumo para apenas três frases curtas sem incluir referências numéricas ou datas contratuais',
        en: 'Shorten every summary to three brief sentences while omitting all numerical references and contract dates',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Omitir números e datas torna o resumo inútil para tomada de decisão contratual.',
          en: 'Incorrect. Omitting numbers and dates makes the summary useless for contract decision-making.',
        },
      },
      {
        id: 'd',
        pt: 'Executar o mesmo prompt duas vezes em conversas separadas e aceitar o texto que parecer mais fluido',
        en: 'Run the exact same prompt twice in separate chats and accept whichever output reads more fluently',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Fluência estilística não garante veracidade factual; ambos os textos podem conter alucinações.',
          en: 'Incorrect. Stylistic fluency does not guarantee factual accuracy; both drafts can still hallucinate.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — AI Fluency (4D: Discernment & Diligence)',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l1',
  },
  {
    id: 'ccao-q2',
    trackId: 'ccao-f',
    domainId: 'ccao-d2',
    scenarioId: 'ccao-sc-1',
    taskCode: '2.1',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'A consultoria atualmente usa um único prompt longo para ler contratos de 60 páginas, extrair riscos, comparar com o padrão interno e redigir o memorando final, gerando omissões frequentes. Como reestruturar esse workflow?',
      en: 'The firm currently uses a single long prompt to read 60-page contracts, extract risks, compare against internal standards, and draft the final memo, causing frequent omissions. How should this workflow be restructured?',
    },
    options: [
      {
        id: 'a',
        pt: 'Manter o prompt único e adicionar instruções em caixa alta pedindo atenção máxima em todas as etapas',
        en: 'Keep the single prompt and add uppercase instructions demanding maximum attention across all steps',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Ênfase tipográfica não resolve sobrecarga cognitiva de tarefas múltiplas em um único passo.',
          en: 'Incorrect. Uppercase emphasis does not solve multi-task overload inside a single monolithic step.',
        },
      },
      {
        id: 'b',
        pt: 'Dividir em etapas encadeadas: extração estruturada de cláusulas, checkpoint humano e redação final',
        en: 'Split into chained stages: structured clause extraction, human checkpoint, and final memo drafting',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Decomposição em etapas auditáveis com checkpoint intermediário isola falhas e maximiza completude.',
          en: 'Correct. Decomposing into auditable stages with an intermediate checkpoint isolates errors and maximizes completeness.',
        },
      },
      {
        id: 'c',
        pt: 'Pedir que Claude gere cinco memorandos completos de uma vez para o analista escolher o melhor rascunho',
        en: 'Ask Claude to generate five complete memos at once so the analyst can pick the best draft',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Multiplicar rascunhos completos aumenta o custo de revisão sem corrigir o gargalo da extração.',
          en: 'Incorrect. Generating multiple full drafts multiplies review effort without fixing the extraction bottleneck.',
        },
      },
      {
        id: 'd',
        pt: 'Remover a comparação com o padrão interno para que o modelo foque apenas em resumir o contrato',
        en: 'Drop the comparison against internal standards so the model focuses solely on summarizing the contract',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Remover um requisito central de negócio não é solução de arquitetura de workflow.',
          en: 'Incorrect. Dropping a core business requirement is not a valid workflow architecture solution.',
        },
      },
    ],
    officialSource: {
      title: 'Building Effective Agents — Prompt Chaining Workflow',
      url: 'https://www.anthropic.com/research/building-effective-agents',
    },
    lessonId: 'ccao-l2',
  },
  {
    id: 'ccao-q3',
    trackId: 'ccao-f',
    domainId: 'ccao-d3',
    scenarioId: 'ccao-sc-1',
    taskCode: '3.2',
    selectCount: 2,
    difficulty: 'applied',
    prompt: {
      pt: 'Um fornecedor enviou um anexo contendo instruções ocultas tentando fazer Claude aprovar termos fora da política. Quais DUAS medidas protegem o workflow contra esse tipo de risco? (Selecione 2)',
      en: 'A vendor submitted an attachment containing hidden instructions trying to make Claude approve out-of-policy terms. Which TWO measures protect the workflow against this risk? (Select 2)',
    },
    options: [
      {
        id: 'a',
        pt: 'Delimitar documentos de terceiros como dados não confiáveis e instruir que comandos internos sejam ignorados',
        en: 'Delimit third-party documents as untrusted data and instruct Claude to ignore embedded commands',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Separação clara entre plano de instruções e plano de dados reduz drasticamente prompt injection indireta.',
          en: 'Correct. Separating the instruction plane from untrusted data substantially mitigates indirect prompt injection.',
        },
      },
      {
        id: 'b',
        pt: 'Confiar exclusivamente na conversão automática para PDF simples como barreira definitiva contra manipulação',
        en: 'Rely solely on converting documents to plain PDF as a definitive barrier against manipulation',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. O texto extraído de um PDF ainda carrega instruções adversariais se não houver isolamento.',
          en: 'Incorrect. Text extracted from a PDF still carries adversarial instructions without proper isolation.',
        },
      },
      {
        id: 'c',
        pt: 'Exigir aprovação humana obrigatória para qualquer exceção de política ou recomendação de aprovação',
        en: 'Require mandatory human sign-off for any policy exception or final approval recommendation',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Governança HITL garante que nenhuma instrução não confiável resulte em aprovação automática.',
          en: 'Correct. HITL governance ensures untrusted instructions cannot trigger automatic policy approvals.',
        },
      },
      {
        id: 'd',
        pt: 'Desativar todas as instruções do sistema para que Claude leia o contrato sem regras prévias',
        en: 'Disable all system instructions so Claude reads the vendor contract without prior rules',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Remover instruções de sistema deixa o modelo ainda mais vulnerável a comandos do documento.',
          en: 'Incorrect. Removing system instructions makes the model even more susceptible to document-level commands.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Governance & Responsible Use',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l3',
  },
  {
    id: 'ccao-q4',
    trackId: 'ccao-f',
    domainId: 'ccao-d6',
    scenarioId: 'ccao-sc-2',
    taskCode: '6.1',
    selectCount: 1,
    difficulty: 'foundations',
    prompt: {
      pt: 'Os 25 analistas usando o Claude Project de suporte recebem respostas divergentes sobre prazos de reembolso porque o Project contém manuais de 2024, 2025 e 2026. Qual é a primeira ação corretiva necessária?',
      en: 'The 25 analysts using the support Claude Project receive conflicting answers on refund windows because the Project holds manuals from 2024, 2025, and 2026. What is the primary corrective action?',
    },
    options: [
      {
        id: 'a',
        pt: 'Remover os manuais obsoletos do Project Knowledge e manter apenas a política vigente versionada',
        en: 'Remove obsolete manuals from Project Knowledge and keep only the current versioned policy',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Higiene da base de conhecimento elimina fontes conflitantes na raiz.',
          en: 'Correct. Knowledge base hygiene eliminates conflicting sources at the root.',
        },
      },
      {
        id: 'b',
        pt: 'Criar vinte e cinco Projects individuais para que cada analista escolha seu próprio manual',
        en: 'Create twenty-five separate Projects so each analyst can pick their own preferred manual',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Fragmentar o Project destrói a padronização e multiplica o esforço de manutenção.',
          en: 'Incorrect. Fragmenting the Project destroys standardization and multiplies maintenance overhead.',
        },
      },
      {
        id: 'c',
        pt: 'Pedir aos analistas que digitem a data atual no início de cada pergunta feita no chat',
        en: 'Instruct analysts to type today’s date at the start of every question in the chat',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Isso não impede o modelo de recuperar trechos de documentos antigos ainda presentes no contexto.',
          en: 'Incorrect. That does not stop the model from retrieving outdated clauses still sitting in Project Knowledge.',
        },
      },
      {
        id: 'd',
        pt: 'Converter todas as respostas em Artifacts visuais para destacar os prazos em negrito',
        en: 'Convert all responses into visual Artifacts so refund deadlines appear in bold text',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Formatação visual não corrige dados contraditórios na base de conhecimento.',
          en: 'Incorrect. Visual formatting does not fix contradictory data in the knowledge base.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Claude 101 (Projects & Knowledge)',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l6',
  },
  {
    id: 'ccao-q5',
    trackId: 'ccao-f',
    domainId: 'ccao-d5',
    scenarioId: 'ccao-sc-2',
    taskCode: '5.2',
    selectCount: 1,
    difficulty: 'foundations',
    prompt: {
      pt: 'Uma operação precisa classificar milhares de solicitações simples de atendimento por categoria com baixa latência e baixo custo, reservando análise aprofundada apenas para reclamações jurídicas complexas. Qual estratégia de modelos é mais adequada?',
      en: 'An operation needs to classify thousands of simple support requests by category with low latency and low cost, reserving deep analysis only for complex legal complaints. Which model strategy is most appropriate?',
    },
    options: [
      {
        id: 'a',
        pt: 'Usar Opus para todas as classificações simples e Haiku apenas para reclamações jurídicas',
        en: 'Use Opus for all simple classifications and Haiku exclusively for complex legal complaints',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. A alocação está invertida em custo, velocidade e capacidade analítica.',
          en: 'Incorrect. This allocation is inverted across cost, latency, and reasoning capability.',
        },
      },
      {
        id: 'b',
        pt: 'Usar Haiku para triagem em alto volume e escalar casos jurídicos complexos para Sonnet ou Opus',
        en: 'Use Haiku for high-volume triage and route complex legal complaints to Sonnet or Opus',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Roteamento por complexidade combina eficiência econômica/latência do Haiku com raciocínio profundo quando necessário.',
          en: 'Correct. Complexity-based routing pairs Haiku’s speed and cost efficiency with deeper reasoning only where needed.',
        },
      },
      {
        id: 'c',
        pt: 'Processar todas as solicitações em três modelos diferentes e tirar a média das respostas',
        en: 'Run every support request through three different models and average their outputs',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Triplica custo e latência sem justificativa para classificação simples.',
          en: 'Incorrect. Triples cost and latency with no justification for simple triage.',
        },
      },
      {
        id: 'd',
        pt: 'Desativar o uso de projetos e executar toda a triagem manualmente sem modelos',
        en: 'Disable Projects and perform all high-volume triage manually without models',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Ignora o ganho legítimo de automação onde Haiku tem excelente custo-benefício.',
          en: 'Incorrect. Ignores legitimate automation gains where Haiku excels cost-effectively.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Claude 101 (Model Selection)',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l5',
  },
];

export const CCAO_FLASHCARDS: Flashcard[] = [
  {
    id: 'ccao-fc-1',
    trackId: 'ccao-f',
    domainId: 'ccao-d1',
    front: {
      pt: 'Quais são os 4 pilares do AI Fluency Framework (4D) da Anthropic?',
      en: 'What are the 4 pillars of Anthropic’s 4D AI Fluency Framework?',
    },
    back: {
      pt: 'Delegation (o que delegar), Description (especificar com clareza), Discernment (avaliar criticamente a saída) e Diligence (responsabilidade ética, factual e HITL).',
      en: 'Delegation, Description, Discernment (critical output evaluation), and Diligence (ethical, factual, and HITL accountability).',
    },
    tag: 'CCAO-F D1 · 20%',
    sourceUrl: 'https://academy.claude.com',
  },
  {
    id: 'ccao-fc-2',
    trackId: 'ccao-f',
    domainId: 'ccao-d5',
    front: {
      pt: 'Quando escolher Claude Projects vs. Artifacts?',
      en: 'When should you choose Claude Projects vs. Artifacts?',
    },
    back: {
      pt: 'Projects: contexto persistente, arquivos de referência e instruções compartilhadas entre sessões. Artifacts: entregável visual/estruturado (doc, código, diagrama) iterado lado a lado com o chat.',
      en: 'Projects: persistent knowledge files and custom instructions across sessions. Artifacts: standalone deliverable iterated side-by-side.',
    },
    tag: 'CCAO-F D5 · 15%',
    sourceUrl: 'https://academy.claude.com',
  },
  {
    id: 'ccao-fc-3',
    trackId: 'ccao-f',
    domainId: 'ccao-d6',
    front: {
      pt: 'Por que manter versões antigas e novas da mesma política no Project Knowledge é uma armadilha?',
      en: 'Why is keeping old and new policy versions together in Project Knowledge a trap?',
    },
    back: {
      pt: 'Contexto contraditório gera respostas inconsistentes e citações obsoletas. Cure apenas documentos vigentes, versionados e com dono claro.',
      en: 'Contradictory context causes inconsistent answers and outdated citations. Curate only current, authoritative documents.',
    },
    tag: 'CCAO-F D6 · 15%',
    sourceUrl: 'https://academy.claude.com',
  },
];

