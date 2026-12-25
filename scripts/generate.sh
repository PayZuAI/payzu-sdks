#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

# O gerador do Python recusa campo que é sempre nulo. Ele não traz informação, então fica fora dos SDKs.
SPEC_DIR=$(mktemp -d)
trap 'rm -rf "$SPEC_DIR"' EXIT
node -e "
const fs = require('node:fs');
const spec = JSON.parse(fs.readFileSync('openapi.json', 'utf8'));
for (const schema of Object.values(spec.components.schemas)) {
  const alwaysNull = Object.keys(schema.properties ?? {}).filter((name) => schema.properties[name].type === 'null');
  for (const name of alwaysNull) delete schema.properties[name];
  if (schema.required) schema.required = schema.required.filter((name) => !alwaysNull.includes(name));
}
fs.writeFileSync(process.argv[1], JSON.stringify(spec, null, 2));
" "$SPEC_DIR/openapi.json"

GENERATOR=(npx --yes @openapitools/openapi-generator-cli@2.39.1 generate -i "$SPEC_DIR/openapi.json"
  --inline-schema-name-mappings "WithdrawBatchFinishedEvent_summary_PROCESSED=WithdrawBatchFinishedEventSummaryProcessed,WithdrawBatchFinishedEvent_summary_REFUSED=WithdrawBatchFinishedEventSummaryRefused")

rm -rf nodejs-gen
"${GENERATOR[@]}" -c config/nodejs.yaml
rm -rf nodejs/src/generated nodejs/docs
mkdir -p nodejs/src/generated nodejs/docs
cp -R nodejs-gen/src/. nodejs/src/generated/
cp -R nodejs-gen/docs/. nodejs/docs/
rm -rf nodejs-gen

for language in python go php ruby java; do
  rm -rf "$language"
  "${GENERATOR[@]}" -c "config/$language.yaml"
done

node -e "
const fs = require('node:fs');
const path = 'php/composer.json';
const composer = JSON.parse(fs.readFileSync(path, 'utf8'));
delete composer.version;
composer.description = 'SDK oficial PHP da API PayZu Pix: depósitos, saques, transferências internas, infrações, relatórios e callbacks.';
composer.keywords = ['payzu', 'pix', 'pagamentos', 'payments', 'brasil', 'sdk', 'api'];
fs.writeFileSync(path, JSON.stringify(composer, null, 4) + '\n');
"

# Por padrão, o modelo em Go recusa a resposta inteira quando a API acrescenta um campo.
perl -ni -e 'print unless /decoder\.DisallowUnknownFields\(\)/' go/model_*.go
