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

# Overview

> Servers, authentication and the conventions every endpoint follows.

## Servers

| Environment | Base URL | Data |
| - | - | - |
| Production | `https://api.skrooge.ai` | Real client books |
| Development | `https://dev.api.skrooge.ai` | Disposable, reset without notice |

Build against development, change the base URL to go live. The contract is identical, and the playground on every endpoint page lets you pick which one to hit.

## Authentication

The endpoints on this site are public: no header, no key, no account.

The rest of the API — documents, transactions, reports — authenticates with a personal API key sent as `X-User-API-Key`. A key acts as its user, carries that user's access in every client they belong to, and can be read-only. Keys are issued from the Skrooge app by a user with owner or full access, and they are shown exactly once.

> [!NOTE]
>
> Those endpoints are not published here yet. If you are integrating with them, ask your Skrooge contact for the partner reference.

## Conventions

> [card] Field naming
>
> Request and response fields are `snake_case`, in both directions.

> [card] Timestamps
>
> ISO 8601, always with an explicit UTC offset.

> [card] Money
>
> Amounts always travel with their currency. There are no bare numbers.

> [card] Additions
>
> Fields get added, never silently repurposed. Ignore unknown ones and your client survives our releases.

## Errors

Every failure uses one body shape with a stable numeric `code`. The [errors page](https://skrooge-ai.mintlify.site/errors.md) lists the codes and says which are worth retrying.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.