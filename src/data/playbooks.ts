import { Playbook } from '../types/certification';

export const PLAYBOOKS: Playbook[] = [
  {
    id: 'pb-agentic-loop',
    title: 'Loop Agêntico Canônico com stop_reason (Python)',
    trackIds: ['ccdv-f', 'ccar-f'],
    category: 'Messages API',
    summary:
      'Implementação de referência do ciclo tool_use → tool_result guiado estritamente por stop_reason, com limite de segurança apenas como fallback.',
    language: 'python',
    code: `import anthropic

client = anthropic.Anthropic()

def run_agent_loop(messages: list, tools: list, max_safety_turns: int = 20):
    for _ in range(max_safety_turns):
        response = client.messages.create(
            model="claude-sonnet-4-5",
            max_tokens=2048,
            tools=tools,
            messages=messages,
        )
        messages.append({"role": "assistant", "content": response.content})

        if response.stop_reason == "end_turn":
            return response

        if response.stop_reason == "tool_use":
            tool_results = []
            for block in response.content:
                if block.type == "tool_use":
                    result = execute_tool_safely(block.name, block.input)
                    tool_results.append({
                        "type": "tool_result",
                        "tool_use_id": block.id,
                        "content": result["payload"],
                        "is_error": result["is_error"],
                    })
            messages.append({"role": "user", "content": tool_results})

    raise RuntimeError("Safety turn cap reached; escalate to human review")`,
    checklist: [
      'Inspeciona response.stop_reason em vez de fazer regex no texto.',
      'Preserva block.id em tool_use_id ao devolver tool_result.',
      'Propaga is_error=True com mensagem acionável quando a tool falha.',
    ],
    sourceUrl: 'https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/how-tool-use-works',
  },
  {
    id: 'pb-mcp-error',
    title: 'Resposta Estruturada de Erro MCP (isError Taxonomy)',
    trackIds: ['ccdv-f', 'ccar-f', 'ccdv-p'],
    category: 'MCP Server',
    summary:
      'Padrão oficial para ferramentas MCP retornarem erros recuperáveis com contexto para o agente decidir entre tentar novamente, corrigir input ou escalar.',
    language: 'json',
    code: `{
  "isError": true,
  "content": [
    {
      "type": "text",
      "text": "{\\"error_category\\": \\"validation\\", \\"retryable\\": true, \\"message\\": \\"order_id must match ^ORD-[0-9]{6}$\\", \\"hint\\": \\"Ask the customer for the 6-digit order number.\\"}"
    }
  ]
}`,
    checklist: [
      'Classifica em transient | validation | business | permission.',
      'Indica explicitamente se retryable é true ou false.',
      'Evita stack traces crus que desperdiçam tokens de contexto.',
    ],
    sourceUrl: 'https://modelcontextprotocol.io/specification',
  },
  {
    id: 'pb-claude-md',
    title: 'Hierarquia Modular de CLAUDE.md para Equipes',
    trackIds: ['ccdv-f', 'ccar-f', 'ccar-p'],
    category: 'Claude Code',
    summary:
      'Estrutura recomendada para repositórios corporativos evitando conflito entre preferências individuais e padrões versionados no Git.',
    language: 'markdown',
    code: `# ./CLAUDE.md (Versionado no Git — compartilhado com toda a equipe)
## Build & Test Commands
- Test: \`npm test -- --run\`
- Typecheck: \`npm run typecheck\`

## Architecture & Rules
@docs/architecture-overview.md
@.claude/rules/api-conventions.md
@.claude/rules/security-boundaries.md

## Repo Etiquette
- Never commit secrets or bypass pre-commit hooks.`,
    checklist: [
      'Preferências pessoais ficam em ~/.claude/CLAUDE.md (fora do Git).',
      'Padrões de equipe ficam em ./CLAUDE.md e .claude/rules/ no repositório.',
      'Imports @path mantêm o arquivo raiz enxuto e modular.',
    ],
    sourceUrl: 'https://code.claude.com/docs/en/best-practices',
  },
  {
    id: 'pb-agent-sdk-hooks',
    title: 'Claude Agent SDK: Subagentes + Hooks de Governança',
    trackIds: ['ccdv-f', 'ccar-f', 'ccdv-p'],
    category: 'Agent SDK',
    summary:
      'Configuração de ferramentas permitidas (incluindo "Task" para subagentes) e hook PreToolUse para barrar comandos destrutivos fora do prompt.',
    language: 'typescript',
    code: `// Exemplo conceitual de governança fora do contexto do modelo
const options = {
  allowedTools: ["Read", "Grep", "Glob", "Task"],
  hooks: {
    PreToolUse: async (input: { tool_name: string; tool_input: Record<string, unknown> }) => {
      if (input.tool_name === "Bash" && String(input.tool_input.command).includes("rm -rf")) {
        return { decision: "block", reason: "Destructive command blocked by policy hook" };
      }
      return { decision: "allow" };
    },
  },
};`,
    checklist: [
      'allowedTools inclui "Task" explicitamente para habilitar subagentes.',
      'Regras críticas de segurança são aplicadas no hook determinístico, não apenas no prompt.',
      'Subagentes recebem briefing completo porque não herdam o histórico do coordenador.',
    ],
    sourceUrl: 'https://github.com/anthropics/claude-agent-sdk-python',
  },
];

