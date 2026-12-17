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

# Skrooge API

> Accounting that keeps itself current — over HTTP.

Skrooge turns documents, bank feeds and ledgers into books that stay closed and current. The API is the same engine the product runs on, without the interface.

> [card] [Quickstart](https://skrooge-ai.mintlify.site/quickstart.md)
>
> Your first call, in under a minute.

> [card] [API reference](https://skrooge-ai.mintlify.site/api-reference/overview.md)
>
> Every endpoint, with a live playground.

> [card] [Errors](https://skrooge-ai.mintlify.site/errors.md)
>
> One error shape, stable numeric codes.

## Make a call

No key, no account, no SDK. This one works from any terminal right now:

```bash curl theme={null}
curl https://api.skrooge.ai/api/system
```

```javascript Node.js theme={null}
const response = await fetch("https://api.skrooge.ai/api/system");

console.log(response.status, await response.json());
```

```python Python theme={null}
import requests

response = requests.get("https://api.skrooge.ai/api/system")
print(response.status_code, response.json())
```

A healthy API answers `200` with an empty object. Anything else — a timeout, a `502`, an HTML page — happened on the way to us, not inside Skrooge.

## How the API is organised

> [card] Public endpoints
>
> Reachable with no credentials. The liveness probe is the whole of it today, and it is documented here in full.

> [card] Partner endpoints
>
> Documents, transactions and reports, reached with a personal API key in the `X-User-API-Key` header. Ask your Skrooge contact to enable one.

Both halves share the same conventions: `snake_case` fields, ISO 8601 timestamps in UTC, and a single error shape carrying a stable numeric `code`. Read them once on the [errors](https://skrooge-ai.mintlify.site/errors.md) page and they hold everywhere.

## Built for agents as much as for people

Skrooge is an accounting system that AI agents operate. These docs are published to be read the same way.

> [card] [llms.txt](https://skrooge-ai.mintlify.site/agents.md#llms-txt)
>
> The whole site as one index, ready to paste into a model's context.

> [card] [MCP server](https://skrooge-ai.mintlify.site/agents.md#mcp-server)
>
> Point Claude, Cursor or Codex at these docs and let them search.

> [card] [Markdown of any page](https://skrooge-ai.mintlify.site/agents.md#markdown-of-any-page)
>
> Every page hands over its own source, or opens itself in your assistant.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.