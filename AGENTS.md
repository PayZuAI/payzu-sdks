# PayZu SDKs: guide for AI agents

PayZu is a Brazilian payments company. This repository is the source of the SDKs for the Pix, Gateway, Exchange and Hub APIs, and for the PayzuCell API (mobile lines), in six languages.

## To use an SDK

Read the guide of the product and language. It has the install command, a first call, the rules for money and the error codes.

| Language | Package | Guide |
|---|---|---|
| Node.js | `@payzu/pix` | https://raw.githubusercontent.com/payzu/payzu-pix-node/main/AGENTS.md |
| Python | `payzu-pix` | https://raw.githubusercontent.com/payzu/payzu-pix-python/main/AGENTS.md |
| PHP | `payzu/pix` | https://raw.githubusercontent.com/payzu/payzu-pix-php/main/AGENTS.md |
| Ruby | `payzu-pix` | https://raw.githubusercontent.com/payzu/payzu-pix-ruby/main/AGENTS.md |
| Java | `br.com.payzu:payzu-pix` | https://raw.githubusercontent.com/payzu/payzu-pix-java/main/AGENTS.md |
| Go | `payzu-pix-go` | https://raw.githubusercontent.com/payzu/payzu-pix-go/main/AGENTS.md |

For Gateway, Exchange (USDT) and Hub (payment accounts), the guide is at `https://raw.githubusercontent.com/payzu/payzu-<product>-<language>/main/AGENTS.md`, where `<product>` is `gateway`, `exchange` or `hub`, and `<language>` is `node`, `python`, `php`, `ruby`, `java` or `go`.

For PayzuCell, the guide is at `https://raw.githubusercontent.com/payzu/payzucell-<language>/main/AGENTS.md`.

To operate an account in a conversation, without writing code, use the MCP server of the product: `https://raw.githubusercontent.com/payzu/payzu-<product>-mcp/main/AGENTS.md`, where `<product>` can also be `pix`. For PayzuCell, it is `https://raw.githubusercontent.com/payzu/payzucell-mcp/main/AGENTS.md`.

## To change this repository

- `go/`, `java/`, `php/`, `python/`, `ruby/` and `nodejs/src/generated` are generated. Change `config/` or `templates/` and run `scripts/generate.sh`.
- `openapi.json` is a copy of https://docs.payzu.com.br/openapi/pix.json. Do not edit it.
- `nodejs/src`, outside `generated`, is written by hand. Run `npm ci && npm run build && npm test` in `nodejs/`.
- A new version of the Pix SDKs changes the number in `config/*.yaml` and has a `## X.Y.Z` section in `CHANGELOG.md`.
- Gateway, Exchange, Hub and PayzuCell (`cell`) live in `products/`. Their code is generated into `products/<product>/build`, which is not in git: change `product.json`, `examples/` or `scripts/products/`, then run `node scripts/products/generate.mjs products/<product> <language>` and `node tests/products/check.mjs products/<product> <language>`.
- A new version of those changes `version` in `product.json` and has a `## X.Y.Z` section in the `CHANGELOG.md` of the folder.
