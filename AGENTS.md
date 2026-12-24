# PayZu Pix SDKs: guide for AI agents

PayZu is a Brazilian payments company. This repository is the source of the six SDKs for the Pix API.

## To use an SDK

Read the guide of the language. It has the install command, the first charge, the webhook check, the rules for money and the error codes.

| Language | Package | Guide |
|---|---|---|
| Node.js | `@payzu/pix` | https://raw.githubusercontent.com/payzu/payzu-pix-node/main/AGENTS.md |
| Python | `payzu-pix` | https://raw.githubusercontent.com/payzu/payzu-pix-python/main/AGENTS.md |
| PHP | `payzu/pix` | https://raw.githubusercontent.com/payzu/payzu-pix-php/main/AGENTS.md |
| Ruby | `payzu-pix` | https://raw.githubusercontent.com/payzu/payzu-pix-ruby/main/AGENTS.md |
| Java | `br.com.payzu:payzu-pix` | https://raw.githubusercontent.com/payzu/payzu-pix-java/main/AGENTS.md |
| Go | `payzu-pix-go` | https://raw.githubusercontent.com/payzu/payzu-pix-go/main/AGENTS.md |

To operate an account in a conversation, without writing code, use the MCP server: https://raw.githubusercontent.com/payzu/payzu-pix-mcp/main/AGENTS.md

## To change this repository

- `go/`, `java/`, `php/`, `python/`, `ruby/` and `nodejs/src/generated` are generated. Change `config/` or `templates/` and run `scripts/generate.sh`.
- `openapi.json` is a copy of https://docs.payzu.com.br/openapi/pix.json. Do not edit it.
- `nodejs/src`, outside `generated`, is written by hand. Run `npm ci && npm run build && npm test` in `nodejs/`.
- A new version changes the number in `config/*.yaml` and has a `## X.Y.Z` section in `CHANGELOG.md`.
