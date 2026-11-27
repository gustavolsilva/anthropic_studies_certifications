import { Question } from '../types/certification';

export const CCAO_EXTRA_QUESTIONS: Question[] = [
  {
    id: 'ccao-q6',
    trackId: 'ccao-f',
    domainId: 'ccao-d1',
    scenarioId: 'ccao-sc-1',
    taskCode: '1.1',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'Um consultor usa Claude para consolidar cinco relatórios financeiros trimestrais em uma tabela executiva. Como garantir que nenhuma métrica numérica tenha sido alterada ou interpolada na síntese?',
      en: 'A consultant uses Claude to consolidate five quarterly financial reports into an executive table. How can the team ensure no numerical metric was altered or interpolated in the synthesis?',
    },
    options: [
      {
        id: 'a',
        pt: 'Exigir que cada célula cite documento e página fonte e realizar conferência amostral dos totais críticos',
        en: 'Require each cell to cite source document and page number and run a spot-check of critical totals',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Rastreabilidade por fonte + conferência numérica humana garante integridade em entregas financeiras.',
          en: 'Correct. Source traceability plus human numerical verification ensures integrity in financial deliverables.',
        },
      },
      {
        id: 'b',
        pt: 'Solicitar que Claude arredonde todos os valores para milhares para evitar discrepâncias decimais',
        en: 'Ask Claude to round every figure to the nearest thousand to avoid decimal discrepancies',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Arredondamento mascara erros de extração sem validar a origem dos números.',
          en: 'Incorrect. Rounding masks extraction errors without validating the source of the figures.',
        },
      },
      {
        id: 'c',
        pt: 'Pedir ao modelo que gere a tabela sem incluir os documentos originais para reduzir ruído visual',
        en: 'Ask the model to generate the table without attaching source documents to reduce visual noise',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Sem os documentos anexados o modelo dependeria de memória paramétrica e alucinaria números.',
          en: 'Incorrect. Without attached documents the model would rely on parametric memory and hallucinate numbers.',
        },
      },
      {
        id: 'd',
        pt: 'Confiar no formato visual de Artifact em Markdown porque tabelas estruturadas não sofrem alucinação',
        en: 'Trust Markdown Artifact formatting because structured tables are immune to hallucinations',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Formatação limpa não impede erros factuais ou numéricos no conteúdo.',
          en: 'Incorrect. Clean formatting does not prevent factual or numerical errors in the content.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — AI Fluency (Discernment)',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l1',
  },
  {
    id: 'ccao-q7',
    trackId: 'ccao-f',
    domainId: 'ccao-d1',
    scenarioId: 'ccao-sc-2',
    taskCode: '1.2',
    selectCount: 2,
    difficulty: 'applied',
    prompt: {
      pt: 'Em uma operação de atendimento, quais DUAS situações exigem gatilho obrigatório de revisão Human-in-the-Loop (HITL) antes de responder ao cliente? (Selecione 2)',
      en: 'In a support operation, which TWO situations require a mandatory Human-in-the-Loop (HITL) review trigger before replying to the customer? (Select 2)',
    },
    options: [
      {
        id: 'a',
        pt: 'Aprovação de exceção de reembolso acima do limite padrão envolvendo disputa regulatória',
        en: 'Approval of an above-limit refund exception involving a regulatory dispute',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Alto impacto financeiro e risco regulatório exigem aprovação humana explícita.',
          en: 'Correct. High financial impact and regulatory risk require explicit human sign-off.',
        },
      },
      {
        id: 'b',
        pt: 'Solicitações simples de horário de funcionamento já publicadas no manual vigente',
        en: 'Simple requests about standard business hours already published in the current manual',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Baixo risco e resposta factual simples não justificam bloqueio HITL obrigatório.',
          en: 'Incorrect. Low-risk factual queries do not justify a mandatory HITL gate.',
        },
      },
      {
        id: 'c',
        pt: 'Comunicação formal envolvendo suspeita de vazamento de dados pessoais (PII) do cliente',
        en: 'Formal communication involving a suspected customer personal data (PII) breach',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Incidentes de privacidade são críticos e irreversíveis, exigindo supervisão humana.',
          en: 'Correct. Privacy incidents are critical and irreversible, requiring human oversight.',
        },
      },
      {
        id: 'd',
        pt: 'Formatação de lista de perguntas frequentes internas para revisão da equipe de treinamento',
        en: 'Formatting an internal FAQ list for review by the internal training team',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Rascunhos internos reversíveis não exigem gate crítico de HITL.',
          en: 'Incorrect. Reversible internal drafts do not require a critical HITL gate.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — AI Fluency (Diligence & Risk)',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l1',
  },
  {
    id: 'ccao-q8',
    trackId: 'ccao-f',
    domainId: 'ccao-d2',
    scenarioId: 'ccao-sc-2',
    taskCode: '2.2',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'Um gerente afirma que o novo workflow com Claude "dobrou a produtividade" porque os rascunhos saem em 10 segundos, mas os analistas gastam 25 minutos extras corrigindo erros de política por atendimento. Qual métrica corrigiria essa avaliação?',
      en: 'A manager claims the new Claude workflow "doubled productivity" because drafts appear in 10 seconds, yet analysts spend 25 extra minutes fixing policy errors per case. Which metric would correct this evaluation?',
    },
    options: [
      {
        id: 'a',
        pt: 'Medir o tempo líquido ponta a ponta incluindo revisão humana e a taxa de retrabalho por caso',
        en: 'Measure end-to-end net cycle time including human review and per-case rework rate',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Eficiência real em workflows humano-IA considera tempo total até a entrega aprovada e taxa de defeitos.',
          en: 'Correct. Real efficiency in human-AI workflows accounts for total time to approved output and defect rates.',
        },
      },
      {
        id: 'b',
        pt: 'Contar apenas o total de palavras geradas por minuto pelo modelo em cada sessão',
        en: 'Count only the total words generated per minute by the model in each session',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Volume de texto gerado sem qualidade agrava o trabalho de revisão.',
          en: 'Incorrect. Output volume without quality increases review burden.',
        },
      },
      {
        id: 'c',
        pt: 'Avaliar exclusivamente o número de conversas abertas pelos analistas durante o turno',
        en: 'Track exclusively the number of chat threads opened by analysts during a shift',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Quantidade de chats abertos não mede resolução nem qualidade.',
          en: 'Incorrect. Thread count measures neither resolution nor quality.',
        },
      },
      {
        id: 'd',
        pt: 'Remover a etapa de revisão humana para eliminar os vinte e cinco minutos de correção',
        en: 'Remove the human review step to eliminate the twenty-five minutes of correction time',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Eliminar revisão apenas empurra erros de política diretamente para os clientes.',
          en: 'Incorrect. Removing review simply pushes policy errors directly to customers.',
        },
      },
    ],
    officialSource: {
      title: 'CCAO-F Exam Guide — Workflow Design & Integration',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l2',
  },
  {
    id: 'ccao-q9',
    trackId: 'ccao-f',
    domainId: 'ccao-d3',
    scenarioId: 'ccao-sc-1',
    taskCode: '3.1',
    selectCount: 1,
    difficulty: 'foundations',
    prompt: {
      pt: 'Um consultor pretende colar planilhas contendo CPF, salários e histórico médico de funcionários em uma conta gratuita pessoal do Claude para acelerar uma análise. Qual princípio de governança está sendo violado?',
      en: 'A consultant plans to paste spreadsheets containing SSNs, salaries, and employee medical history into a free personal Claude account to speed up an analysis. Which governance principle is being violated?',
    },
    options: [
      {
        id: 'a',
        pt: 'Uso de ambiente sem garantias contratuais corporativas para dados sensíveis regulados (PII/saúde)',
        en: 'Using an environment without enterprise contractual protections for regulated sensitive data (PII/health)',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Dados regulados e PII exigem workspace corporativo aprovado, minimização/anonimização e conformidade contratual.',
          en: 'Correct. Regulated data and PII require an approved enterprise workspace, minimization/anonymization, and contractual compliance.',
        },
      },
      {
        id: 'b',
        pt: 'Planilhas tabulares precisam ser convertidas em imagens antes de qualquer análise corporativa',
        en: 'Tabular spreadsheets must always be converted into image files prior to corporate analysis',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. O problema é privacidade e perímetro de dados, não o formato tabular.',
          en: 'Incorrect. The issue is data privacy and perimeter, not the tabular file format.',
        },
      },
      {
        id: 'c',
        pt: 'Contas pessoais permitem análises financeiras, mas bloqueiam exclusivamente cálculos de média salarial',
        en: 'Personal accounts permit financial analyses but exclusively block salary average calculations',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. A restrição é organizacional e regulatória sobre dados sensíveis.',
          en: 'Incorrect. The restriction is organizational and regulatory regarding sensitive data.',
        },
      },
      {
        id: 'd',
        pt: 'O único risco técnico envolve possível lentidão de rede ao enviar mais de cem linhas',
        en: 'The only technical risk involves potential network slowdowns when uploading over one hundred rows',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. O risco principal é vazamento/exposição de dados regulados fora da política corporativa.',
          en: 'Incorrect. The primary risk is exposing regulated data outside corporate policy.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Responsible Use & Data Privacy',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l3',
  },
  {
    id: 'ccao-q10',
    trackId: 'ccao-f',
    domainId: 'ccao-d3',
    scenarioId: 'ccao-sc-2',
    taskCode: '3.2',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'Uma equipe usa Claude para pré-classificar candidatos a vagas internas com base em textos de autoavaliação, e auditorias revelam notas sistematicamente menores para certos perfis regionais. Como mitigar esse viés?',
      en: 'A team uses Claude to pre-score internal job candidates based on self-assessments, and audits reveal systematically lower scores for certain regional profiles. How should this bias be mitigated?',
    },
    options: [
      {
        id: 'a',
        pt: 'Anonimizar atributos irrelevantes, definir rubrica objetiva de competências e manter revisão humana',
        en: 'Anonymize irrelevant attributes, define an objective competency rubric, and enforce human review',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Remoção de identificadores não relacionados ao cargo + rubrica explícita + auditoria humana mitigam viés.',
          en: 'Correct. Stripping non-job-related identifiers, using explicit rubrics, and human review mitigate bias.',
        },
      },
      {
        id: 'b',
        pt: 'Interromper todas as auditorias estatísticas para evitar ajustes manuais nos critérios de seleção',
        en: 'Stop running statistical audits so manual adjustments to selection criteria are not needed',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Ocultar a auditoria perpetua o viés sem correção.',
          en: 'Incorrect. Stopping audits perpetuates unaddressed bias.',
        },
      },
      {
        id: 'c',
        pt: 'Solicitar que o modelo gere notas aleatórias sempre que detectar nomes de cidades no texto',
        en: 'Instruct the model to output random scores whenever it detects city names in the text',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Notas aleatórias invalidam o processo seletivo.',
          en: 'Incorrect. Random scoring invalidates the evaluation process.',
        },
      },
      {
        id: 'd',
        pt: 'Trocar o formato de saída de tabela numérica para parágrafos subjetivos sem critérios fixos',
        en: 'Switch output format from a numerical rubric to open-ended paragraphs without fixed criteria',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Menos estrutura aumenta a subjetividade e pode ampliar vieses implícitos.',
          en: 'Incorrect. Less structure increases subjectivity and can amplify implicit bias.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — AI Fluency (Bias Mitigation)',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l3',
  },
  {
    id: 'ccao-q11',
    trackId: 'ccao-f',
    domainId: 'ccao-d4',
    scenarioId: 'ccao-sc-2',
    taskCode: '4.1',
    selectCount: 1,
    difficulty: 'foundations',
    prompt: {
      pt: 'Um prompt de equipe diz apenas: "Escreva bem e não use jargão". Os analistas obtêm resultados inconsistentes. Como aplicar as melhores práticas da Anthropic para estabilizar o template?',
      en: 'A team prompt only says: "Write well and do not use jargon." Analysts get inconsistent outputs. How should Anthropic best practices be applied to stabilize the template?',
    },
    options: [
      {
        id: 'a',
        pt: 'Especificar audiência, formato exato, motivação da regra e incluir dois exemplos de referência',
        en: 'Specify target audience, exact output format, rule motivation, and include two reference examples',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Audiência + formato + porquê + few-shot examples eliminam ambiguidade.',
          en: 'Correct. Audience + format + motivation + few-shot examples eliminate ambiguity.',
        },
      },
      {
        id: 'b',
        pt: 'Adicionar dez frases negativas listando todas as palavras técnicas proibidas no idioma',
        en: 'Add ten negative sentences listing every forbidden technical term in the language',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Listas negativas extensas são frágeis comparadas a instruções positivas e exemplos.',
          en: 'Incorrect. Long negative word lists are brittle compared to positive constraints and examples.',
        },
      },
      {
        id: 'c',
        pt: 'Remover qualquer menção a público-alvo para tornar o template mais flexível e genérico',
        en: 'Remove any mention of target audience to make the template more flexible and generic',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Falta de audiência definida é uma das causas da variação de tom.',
          en: 'Incorrect. Lack of defined audience is a primary cause of tone drift.',
        },
      },
      {
        id: 'd',
        pt: 'Executar o prompt apenas em conversas privadas sem compartilhar o template no Project',
        en: 'Run the prompt only in private chats without sharing the template inside the Project',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Isso impede padronização entre os membros da equipe.',
          en: 'Incorrect. This prevents standardization across team members.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Docs — Prompt Engineering Best Practices',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
    },
    lessonId: 'ccao-l4',
  },
  {
    id: 'ccao-q12',
    trackId: 'ccao-f',
    domainId: 'ccao-d4',
    scenarioId: 'ccao-sc-1',
    taskCode: '4.2',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'Depois de alterar uma instrução em um template compartilhado para corrigir um caso raro, outros três tipos comuns de relatório passaram a omitir o resumo executivo. Qual prática teria prevenido essa regressão?',
      en: 'After editing an instruction in a shared template to fix a rare edge case, three common report types started omitting the executive summary. Which practice would have prevented this regression?',
    },
    options: [
      {
        id: 'a',
        pt: 'Validar a alteração contra um conjunto fixo de casos de teste representativos antes de publicar',
        en: 'Validate the edit against a fixed set of representative test cases before publishing',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Testes de regressão em golden examples garantem que correções pontuais não quebrem fluxos principais.',
          en: 'Correct. Regression testing against golden examples ensures edge-case fixes do not break core flows.',
        },
      },
      {
        id: 'b',
        pt: 'Duplicar o template inteiro em cinco versões diferentes sem apagar as versões quebradas',
        en: 'Duplicate the entire template into five separate versions without retiring broken ones',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Proliferar versões gera confusão operacional e não testa mudanças.',
          en: 'Incorrect. Proliferating versions creates operational confusion without testing edits.',
        },
      },
      {
        id: 'c',
        pt: 'Permitir que cada analista edite o template oficial livremente durante o atendimento ao vivo',
        en: 'Allow every analyst to freely edit the official template during live customer handling',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Edições sem controle agravam inconsistência e regressões.',
          en: 'Incorrect. Uncontrolled edits worsen inconsistency and regressions.',
        },
      },
      {
        id: 'd',
        pt: 'Encurtar todos os documentos de entrada para menos de uma página antes de testar o prompt',
        en: 'Shorten all input documents to under one page before testing the edited prompt',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Testar apenas entradas artificiais curtas não reflete os casos reais de produção.',
          en: 'Incorrect. Testing only artificially short inputs fails to reflect real production cases.',
        },
      },
    ],
    officialSource: {
      title: 'CCAO-F Exam Guide — Prompt Troubleshooting & Regression',
      url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview',
    },
    lessonId: 'ccao-l4',
  },
  {
    id: 'ccao-q13',
    trackId: 'ccao-f',
    domainId: 'ccao-d5',
    scenarioId: 'ccao-sc-1',
    taskCode: '5.1',
    selectCount: 1,
    difficulty: 'foundations',
    prompt: {
      pt: 'Um consultor precisa construir e iterar visualmente um painel comparativo de 5 fornecedores que será refinado várias vezes ao lado da conversa e exportado depois. Qual recurso do Claude é mais indicado?',
      en: 'A consultant needs to build and visually iterate on a 5-vendor comparison dashboard refined across multiple turns alongside the chat and exported afterward. Which Claude capability is best suited?',
    },
    options: [
      {
        id: 'a',
        pt: 'Claude Artifacts, pois isola o entregável iterável em painel dedicado separado do diálogo',
        en: 'Claude Artifacts, as it isolates the iterable deliverable in a dedicated side-by-side panel',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Artifacts foi projetado exatamente para criação e iteração visual de entregas lado a lado com o chat.',
          en: 'Correct. Artifacts is designed specifically for creating and iterating on standalone deliverables side-by-side.',
        },
      },
      {
        id: 'b',
        pt: 'Chat avulso sem Artifacts, copiando manualmente o documento inteiro a cada pequeno ajuste',
        en: 'Standard chat without Artifacts, manually copying the full document after every small edit',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Mistura revisão com versão final e gera atrito desnecessário.',
          en: 'Incorrect. Mixes discussion with the deliverable and adds unnecessary friction.',
        },
      },
      {
        id: 'c',
        pt: 'Somente Research mode, pois ele existe exclusivamente para desenhar tabelas visuais estáticas',
        en: 'Research mode exclusively, because it exists solely for drawing static visual tables',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Research é voltado para investigação multi-fonte, não edição iterativa de entregáveis.',
          en: 'Incorrect. Research is for multi-source investigation, not iterative deliverable editing.',
        },
      },
      {
        id: 'd',
        pt: 'Configuração local de ~/.claude/CLAUDE.md para renderizar planilhas no terminal',
        en: 'Local ~/.claude/CLAUDE.md configuration to render visual spreadsheets inside the terminal',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. CLAUDE.md é configuração de código no Claude Code CLI, não ferramenta de entrega visual para consultores.',
          en: 'Incorrect. CLAUDE.md is a Claude Code CLI configuration file, not a visual consulting deliverable tool.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic Academy — Claude 101 (Artifacts)',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l5',
  },
  {
    id: 'ccao-q14',
    trackId: 'ccao-f',
    domainId: 'ccao-d6',
    scenarioId: 'ccao-sc-2',
    taskCode: '6.2',
    selectCount: 1,
    difficulty: 'applied',
    prompt: {
      pt: 'Um Claude Project contém políticas internas de desconto confidenciais e guias públicos de atendimento. Um novo estagiário precisa apenas consultar o guia público, sem acesso às margens confidenciais. Como configurar o workspace?',
      en: 'A Claude Project contains confidential internal discount policies alongside public support guides. A new intern only needs access to the public guide without seeing confidential margins. How should the workspace be configured?',
    },
    options: [
      {
        id: 'a',
        pt: 'Separar os materiais públicos em um Project dedicado aplicando princípio do menor privilégio',
        en: 'Separate public materials into a dedicated Project enforcing the principle of least privilege',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Permissões de Project são compartilhadas no nível do workspace; segregar conteúdo confidencial protege dados.',
          en: 'Correct. Project permissions apply at the workspace/project boundary; segregating confidential files protects data.',
        },
      },
      {
        id: 'b',
        pt: 'Pedir nas instruções customizadas que Claude não mostre os arquivos confidenciais ao estagiário',
        en: 'Ask in custom instructions that Claude hide confidential files when the intern asks questions',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Instruções em linguagem natural não substituem controle de acesso no nível de compartilhamento.',
          en: 'Incorrect. Natural-language instructions do not replace access control at the sharing level.',
        },
      },
      {
        id: 'c',
        pt: 'Conceder acesso completo de edição e confiar em acordo verbal de confidencialidade interna',
        en: 'Grant full edit access to the Project and rely on a verbal internal confidentiality agreement',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Viola o princípio de menor privilégio na governança de conhecimento.',
          en: 'Incorrect. Violates least privilege in knowledge governance.',
        },
      },
      {
        id: 'd',
        pt: 'Compactar os documentos confidenciais em arquivo ZIP dentro do mesmo Project compartilhado',
        en: 'Compress confidential documents into a ZIP archive inside the same shared Project',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Não resolve controle de acesso nem organiza o conhecimento de forma adequada.',
          en: 'Incorrect. Fails to enforce access control and degrades knowledge organization.',
        },
      },
    ],
    officialSource: {
      title: 'CCAO-F Exam Guide — Knowledge Management & Permissions',
      url: 'https://academy.claude.com',
    },
    lessonId: 'ccao-l6',
  },
  {
    id: 'ccao-q15',
    trackId: 'ccao-f',
    domainId: 'ccao-d2',
    scenarioId: 'ccao-sc-1',
    taskCode: '2.1',
    selectCount: 1,
    difficulty: 'foundations',
    prompt: {
      pt: 'Qual etapa deve vir imediatamente após a extração inicial de cláusulas contratuais em um fluxo crítico de alto valor antes de gerar a recomendação executiva final?',
      en: 'Which step should immediately follow initial contract clause extraction in a high-value critical workflow before generating the final executive recommendation?',
    },
    options: [
      {
        id: 'a',
        pt: 'Um checkpoint de verificação factual comparando os dados extraídos contra as cláusulas originais',
        en: 'A factual verification checkpoint comparing extracted data against the original clauses',
        isCorrect: true,
        rationale: {
          pt: 'Correto. Validar a base extraída antes da síntese impede propagação de erros para a decisão executiva.',
          en: 'Correct. Validating extracted facts before synthesis prevents error propagation into executive decisions.',
        },
      },
      {
        id: 'b',
        pt: 'Tradução automática da recomendação final para três idiomas antes de checar os números',
        en: 'Automatic translation of the final recommendation into three languages before checking numbers',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Traduzir conteúdo não validado apenas multiplica possíveis erros.',
          en: 'Incorrect. Translating unverified content merely multiplies potential errors.',
        },
      },
      {
        id: 'c',
        pt: 'Publicação direta no portal da diretoria para acelerar a coleta de feedback informal',
        en: 'Direct publishing to the executive portal to speed up informal stakeholder feedback',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Publicar antes da verificação viola governança e qualidade.',
          en: 'Incorrect. Publishing prior to verification violates governance and quality control.',
        },
      },
      {
        id: 'd',
        pt: 'Exclusão dos arquivos originais do contrato para liberar memória no chat antes da síntese',
        en: 'Deletion of the original contract files to free up chat memory prior to synthesis',
        isCorrect: false,
        rationale: {
          pt: 'Incorreto. Remover a fonte impede qualquer auditoria posterior.',
          en: 'Incorrect. Removing the source prevents any subsequent audit.',
        },
      },
    ],
    officialSource: {
      title: 'Anthropic — Building Effective Agents',
      url: 'https://www.anthropic.com/research/building-effective-agents',
    },
    lessonId: 'ccao-l2',
  },
];

