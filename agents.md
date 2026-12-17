---
agent:
  instructions: Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.
  endpoint: https://skrooge-ai.mintlify.site/.well-known/search?q={query}
  method: GET
  documentation: https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
---

> ## Documentation Index
> Fetch the complete documentation index at: https://skrooge-ai.mintlify.site/llms.txt
> Use this file to discover all available pages before exploring further.

# Docs for agents

> These pages are machine-readable on purpose.

Skrooge is an accounting system that people and agents operate side by side. The documentation is published the same way: everything a human reads here is also available in a form a model can consume.

## llms.txt

The site publishes an index of every page at `/llms.txt`, and the full text of all of them at `/llms-full.txt`. Paste either into a model's context when you want it to answer questions about this API.

```bash theme={null}
curl https://docs.skrooge.ai/llms.txt
```

## MCP server

The docs expose an MCP server at `/mcp`. Connect it and your assistant can search these pages itself instead of guessing.

```bash Claude Code theme={null}
claude mcp add --transport http skrooge-docs https://docs.skrooge.ai/mcp
```

```json Cursor theme={null}
{
  "mcpServers": {
    "skrooge-docs": {
      "url": "https://docs.skrooge.ai/mcp"
    }
  }
}
```

```json VS Code theme={null}
{
  "servers": {
    "skrooge-docs": {
      "type": "http",
      "url": "https://docs.skrooge.ai/mcp"
    }
  }
}
```

## Markdown of any page

Append `.md` to any URL on this site and you get the source instead of the rendered page:

```bash theme={null}
curl https://docs.skrooge.ai/errors.md
```

The menu beside each page title does the same in one click — copy the page, open it in Claude or ChatGPT, or download the OpenAPI spec behind the API reference.

> [!NOTE]
>
> The spec is the contract. When an agent asks what a field means, point it at the spec rather than at prose: the spec is generated from the running API.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.