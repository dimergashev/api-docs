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

# Ping

> Liveness probe. Answers `200` with an empty object while the API is serving traffic.

Use it to verify connectivity, TLS and proxy configuration from your environment before you debug anything else. It touches no data and needs no credentials.



## OpenAPI

````yaml /specs/skrooge-public.json get /api/system
openapi: 3.1.0
info:
  title: Skrooge Public API
  version: 1.0.0
  description: Public, unauthenticated endpoints of the Skrooge platform.
servers:
  - url: https://api.skrooge.ai
    description: Production
  - url: https://dev.api.skrooge.ai
    description: Development
security: []
tags:
  - name: System
    description: Liveness and connectivity. Nothing here touches a client's books.
paths:
  /api/system:
    get:
      tags:
        - System
      summary: Ping
      description: >-
        Liveness probe. Answers `200` with an empty object while the API is
        serving traffic.


        Use it to verify connectivity, TLS and proxy configuration from your
        environment before you debug anything else. It touches no data and needs
        no credentials.
      operationId: ping
      responses:
        '200':
          description: The API is up.
          content:
            application/json:
              schema:
                type: object
              example: {}
      x-codeSamples:
        - lang: JavaScript
          label: Node.js
          source: |-
            const response = await fetch("https://api.skrooge.ai/api/system");

            if (!response.ok) {
              throw new Error(`Skrooge unreachable: ${response.status}`);
            }
        - lang: Python
          label: Python
          source: >-
            import requests


            response = requests.get("https://api.skrooge.ai/api/system",
            timeout=5)

            response.raise_for_status()

````

This documentation is built and hosted on [Mintlify](https://mintlify.com), a developer documentation platform.