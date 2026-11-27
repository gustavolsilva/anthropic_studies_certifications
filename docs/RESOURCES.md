# Anthropic Certifications Resources

## Knowledge

### Programas Oficiais, Academy & Exames
- [Anthropic Academy — `academy.claude.com`](https://academy.claude.com) e [Portal Skilljar — `anthropic.skilljar.com`](https://anthropic.skilljar.com)
  Catálogo oficial gratuito de cursos da Anthropic (*Claude 101*, *AI Fluency 4D*, *Building with the Claude API*, *Claude Code in Action*, *Intro & Advanced MCP*, *Agent Skills*, *Amazon Bedrock*, *Google Cloud Vertex AI*). Use para: base estruturada por domínio e certificados de conclusão.
- [Anthropic Partner Academy — `anthropic-partners.skilljar.com`](https://anthropic-partners.skilljar.com)
  Ambiente oficial da Claude Partner Network contendo os guias PDF versionados de exame (v1.1 — 07/12/2026), trilhas preparatórias oficiais e link direto de agendamento na Pearson VUE. Use para: conferir a versão vigente de cada blueprint antes de agendar a prova.
- [Pearson VUE — Anthropic Certification Program](https://www.pearsonvue.com)
  Políticas oficiais de prova supervisionada (OnVUE e centros presenciais), regras de reagendamento, nota de corte (720/1000) e carências de retentativa (14 / 30 / 90 dias). Use para: logística de exame e renovação anual.

### Documentação Técnica Primária da Anthropic
- [Prompt Engineering Overview & Best Practices](https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview)
  Guia vivo da Anthropic sobre tags XML semânticas, *prefill*, *few-shot*, *Chain-of-Thought*, *extended thinking* e critérios explícitos. Use para: CCAO-F, CCDV-F Domínio 3 e CCAR-F Domínio 3.
- [Anthropic Interactive Prompt Engineering Tutorial (GitHub)](https://github.com/anthropics/prompt-eng-interactive-tutorial)
  Laboratório oficial passo a passo da Anthropic. Use para: fixação prática de estruturação de prompts e saída estruturada.
- [Tool Use Overview & How Tool Use Works](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview)
  Especificação oficial de definição de ferramentas, JSON Schema, ciclo `tool_use` / `tool_result`, `stop_reason` e `tool_choice`. Use para: CCDV-F Domínio 6 e CCAR-F Domínios 1 e 4.
- [Prompt Caching & Tool Use with Prompt Caching](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching)
  Mecânica de cache de contexto, invalidação por troca de modelo/ferramentas e economia de latência/custo. Use para: CCDV-F Domínio 4, CCDV-P Domínio 8 e CCAR-P Domínio 3.
- [Claude Code Best Practices](https://code.claude.com/docs/en/best-practices)
  Referência oficial sobre hierarquia de `CLAUDE.md`, `.claude/rules/`, comandos customizados, hooks, plan mode, otimização de contexto e CI/CD. Use para: CCDV-F Domínio 7, CCAR-F Domínio 2 e CCDV-P Domínio 7.
- [Claude Agent SDK (Python)](https://github.com/anthropics/claude-agent-sdk-python)
  Implementação oficial do loop agêntico autônomo, subagentes (`Task` tool / `allowedTools`), servidores MCP in-process (`create_sdk_mcp_server`) e hooks de ciclo de vida (`PreToolUse`, `PostToolUse`, `PostToolUseFailure`). Use para: CCDV-F Domínio 2, CCAR-F Domínio 1 e CCDV-P Domínio 2.
- [Model Context Protocol — Architecture & Specification](https://modelcontextprotocol.io/specification)
  Especificação aberta oficial do MCP: transportes, servidores, clientes, recursos, prompts, flag `isError` e segurança. Use para: CCDV-F Domínio 6, CCAR-F Domínio 4 e CCAR-P Domínio 1.

### Artigos Fundacionais da Anthropic Engineering
- [Building Effective Agents](https://www.anthropic.com/research/building-effective-agents)
  Taxonomia oficial da Anthropic diferenciando *workflows* (prompt chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer) de *agents* autônomos e o princípio de evitar over-engineering. Use para: CCAR-F Domínio 1 e CCAR-P Domínio 2.
- [Effective Context Engineering for AI Agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
  Padrões oficiais contra degradação de contexto (*context rot*), poda de retornos verbosos de ferramentas, compactação segura e preservação de fatos críticos. Use para: CCAR-F Domínio 5 e CCDV-F Domínio 3.
- [Writing Effective Tools for Agents](https://www.anthropic.com/engineering/writing-tools-for-agents)
  Princípios oficiais para descrições determinísticas de ferramentas, fronteiras sem sobreposição, respostas de erro acionáveis e limites de quantidade de ferramentas ativas. Use para: CCAR-F Domínio 4 e CCDV-F Domínio 6.

## Wisdom (Communities)

- [Anthropic Developer Discord](https://www.anthropic.com/discord)
  Comunidade oficial de desenvolvedores e arquitetos construindo com Claude API, Agent SDK, MCP e Claude Code. Use para: validar padrões reais de produção e tirar dúvidas de borda sobre SDK e MCP.
- [GitHub Discussions — Model Context Protocol](https://github.com/orgs/modelcontextprotocol/discussions)
  Discussões técnicas de mantenedores e implementadores de servidores/clientes MCP em produção. Use para: padrões avançados de transporte, segurança e evolução do protocolo.
- [Claude Partner Network Community / Partner Academy Forums](https://anthropic-partners.skilljar.com)
  Espaço de parceiros oficiais para troca de experiências sobre preparação, atualizações de blueprint e renovações de certificação. Use para: acompanhar mudanças de currículo e relatos reais de prova.

## Gaps

- **PDFs oficiais completos de Task Statements v1.1 (CCAO-F, CCDV-F, CCAR-P, CCDV-P):** Os PDFs integrais ficam atrás do login da Anthropic Partner Academy. Assim que o usuário tiver acesso aos PDFs na Partner Academy, podemos importar/revisar qualquer *Task Statement* adicional para manter fidelidade de 100%.
- **Referência direta do portal DP-750 / DP-700:** Os repositórios anteriores não estão acessíveis neste workspace; caso o usuário queira espelhar algum componente específico deles, registrar em `NOTES.md`.

