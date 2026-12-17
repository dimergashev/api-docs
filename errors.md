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

# Errors

> One shape, stable codes, an explicit verdict on retrying.

Every failure in Skrooge answers with the same body, whatever the endpoint and whatever the status:

```json theme={null}
{
  "code": 4000,
  "name": "BAD_REQUEST",
  "details": ["Not readable request."],
  "retryable": false
}
```

**code** `integer` *required*

Stable Skrooge error code. This is the field to branch on: HTTP statuses are coarse, and messages are written for humans.

**name** `string` *required*

Machine-readable name of the same code. Log it; it survives wording changes.

**details** `string[]`

Human-readable explanation. Safe to show in a UI, never safe to parse.

**retryable** `boolean`

Whether repeating the identical request can succeed later. When `false`, a retry only costs you latency.

## Codes you will meet

| Code | Name | HTTP | What it means |
| - | - | - | - |
| `1003` | `UNAUTHORIZED` | 401 | No credentials, or they were not accepted |
| `1011` | `BAD_CREDENTIALS` | 401 | A token or key was present but malformed, expired or signed by someone else |
| `1004` | `FORBIDDEN` | 403 | Authenticated, and still not allowed to touch this |
| `4000` | `BAD_REQUEST` | 400 | The request did not satisfy the contract on this page |
| `1002` | `DISCONNECTED` | 503 | A dependency we need is unavailable. `retryable` is `true` |
| `1006` | `TIMEOUT` | 503 | We gave up waiting on a dependency. `retryable` is `true` |
| `1000` | `UNKNOWN` | 500 | Our fault, already in our logs |

> [!WARNING]
>
> `401` and `403` are not interchangeable. A `401` invites you to fix your credentials. A `403` says the credentials are fine and the answer is still no — retrying it never helps.

## Missing and forbidden look alike on purpose

A resource that belongs to another client answers exactly like one that does not exist: the same status, the same code, the same body. That is deliberate — it keeps the API from confirming that an id exists to someone who may not see it.


This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.