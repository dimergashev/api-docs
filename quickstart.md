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

# Quickstart

> From nothing to a verified call in three steps.

The public half of the Skrooge API needs no account and no key. Start there: it proves your network, your TLS and your client before credentials can confuse the picture.

**1. Check that you can reach us**

```bash curl theme={null}
curl -i https://api.skrooge.ai/api/system
```

```javascript Node.js theme={null}
const response = await fetch("https://api.skrooge.ai/api/system");

console.log(response.status); // 200
```

```python Python theme={null}
import requests

print(requests.get("https://api.skrooge.ai/api/system").status_code)  # 200
```

A healthy API answers `200` with `{}`. If this call fails, nothing else will work — the problem is between you and us.

**2. Point it at development**

Build against the development server and switch the base URL to go live. Same contract, disposable data:

```bash theme={null}
curl -i https://dev.api.skrooge.ai/api/system
```

**3. Know the failure shape**

Every Skrooge error answers in one shape, whatever the endpoint and whatever the status:

```json theme={null}
{
  "code": 4000,
  "name": "BAD_REQUEST",
  "details": ["Not readable request."],
  "retryable": false
}
```

Branch on `code`, never on the message. See [errors](https://skrooge-ai.mintlify.site/errors.md) for the full contract.

## Next

> [card] [API reference](https://skrooge-ai.mintlify.site/api-reference/overview.md)
>
> Run these requests from the browser.

> [card] [Errors](https://skrooge-ai.mintlify.site/errors.md)
>
> Every code, and which ones are worth retrying.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.