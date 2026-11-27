import { AcademyCourse } from '../types/certification';

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'acad-claude-101',
    title: 'Claude 101',
    category: 'Productivity & Fluency',
    url: 'https://academy.claude.com',
    duration: '1h 30m',
    free: true,
    coversTracks: ['ccao-f'],
    mappedDomains: ['CCAO-F D4, D5, D6'],
    description:
      'Fundamentos do trabalho diário com Claude, uso estratégico de Projects, Artifacts, Skills e boas práticas iniciais de contexto.',
  },
  {
    id: 'acad-ai-fluency',
    title: 'AI Fluency: Framework & Foundations (4D Approach)',
    category: 'Productivity & Fluency',
    url: 'https://academy.claude.com',
    duration: '2h 00m',
    free: true,
    coversTracks: ['ccao-f', 'ccar-p'],
    mappedDomains: ['CCAO-F D1, D2, D3', 'CCAR-P D4, D5'],
    description:
      'Ensina o framework oficial 4D da Anthropic (Delegation, Description, Discernment, Diligence) para colaboração humano-IA segura e auditável.',
  },
  {
    id: 'acad-building-api',
    title: 'Building with the Claude API (Claude Platform 101)',
    category: 'Developer & API',
    url: 'https://anthropic.skilljar.com',
    duration: '4h 30m',
    free: true,
    coversTracks: ['ccdv-f', 'ccar-f', 'ccdv-p'],
    mappedDomains: ['CCDV-F D1, D3, D4, D6', 'CCAR-F D3, D4'],
    description:
      'Curso técnico completo de Messages API em Python e TypeScript: streaming, prompt caching, tool use, structured outputs e evals.',
  },
  {
    id: 'acad-claude-code',
    title: 'Claude Code in Action (Claude Code 101)',
    category: 'Developer & API',
    url: 'https://anthropic.skilljar.com',
    duration: '2h 30m',
    free: true,
    coversTracks: ['ccdv-f', 'ccar-f', 'ccdv-p', 'ccar-p'],
    mappedDomains: ['CCDV-F D7', 'CCAR-F D2', 'CCDV-P D7', 'CCAR-P D7'],
    description:
      'Uso prático do Claude Code CLI, hierarquia de CLAUDE.md, comandos customizados, hooks, plan mode e automação em pipelines CI/CD.',
  },
  {
    id: 'acad-mcp-intro',
    title: 'Introduction to Model Context Protocol (MCP)',
    category: 'MCP & Agents',
    url: 'https://anthropic.skilljar.com',
    duration: '2h 00m',
    free: true,
    coversTracks: ['ccdv-f', 'ccar-f'],
    mappedDomains: ['CCDV-F D6', 'CCAR-F D4'],
    description:
      'Arquitetura cliente-servidor do MCP, exposição de tools, resources e prompts usando o padrão aberto da Anthropic.',
  },
  {
    id: 'acad-mcp-advanced',
    title: 'Model Context Protocol (MCP): Advanced Topics',
    category: 'MCP & Agents',
    url: 'https://anthropic.skilljar.com',
    duration: '3h 00m',
    free: true,
    coversTracks: ['ccar-f', 'ccdv-p', 'ccar-p'],
    mappedDomains: ['CCAR-F D4', 'CCDV-P D1, D5', 'CCAR-P D1'],
    description:
      'Construção de servidores e clientes MCP avançados, transportes remotos, tratamento estruturado de erros (isError) e segurança.',
  },
  {
    id: 'acad-agent-skills',
    title: 'Introduction to Agent Skills',
    category: 'MCP & Agents',
    url: 'https://anthropic.skilljar.com',
    duration: '1h 45m',
    free: true,
    coversTracks: ['ccdv-f', 'ccar-f', 'ccar-p'],
    mappedDomains: ['CCDV-F D2', 'CCAR-F D2', 'CCAR-P D6'],
    description:
      'Empacotamento de capacidades modulares e reutilizáveis para agentes e Claude Code.',
  },
  {
    id: 'acad-bedrock',
    title: 'Claude with Amazon Bedrock',
    category: 'Cloud Platforms',
    url: 'https://anthropic.skilljar.com',
    duration: '2h 30m',
    free: true,
    coversTracks: ['ccdv-p', 'ccar-p'],
    mappedDomains: ['CCDV-P D1, D8', 'CCAR-P D1'],
    description:
      'Provisionamento, IAM, invocação, streaming e padrões de produção rodando Claude nativamente na AWS via Amazon Bedrock.',
  },
  {
    id: 'acad-vertex',
    title: "Claude with Google Cloud's Vertex AI",
    category: 'Cloud Platforms',
    url: 'https://anthropic.skilljar.com',
    duration: '2h 30m',
    free: true,
    coversTracks: ['ccdv-p', 'ccar-p'],
    mappedDomains: ['CCDV-P D1, D8', 'CCAR-P D1'],
    description:
      'Implantação corporativa, governança e escalabilidade de modelos Claude no ecossistema Google Cloud Vertex AI.',
  },
];

