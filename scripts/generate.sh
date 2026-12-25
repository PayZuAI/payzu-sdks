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

# Por padrão, o texto do formulário com arquivo sai do Java em ISO-8859-1, e o envio sem arquivo quebra.
perl -pi -e 's/i < (\w+)\.size\(\)/$1 != null && i < $1.size()/; s/(addTextBody\(.*\.toString\(\))\)/$1, org.apache.http.entity.ContentType.TEXT_PLAIN.withCharset(java.nio.charset.StandardCharsets.UTF_8))/' java/src/main/java/br/com/payzu/pix/api/*.java

# Por padrão, o PHP envia 1 e 0 nos filtros de sim ou não, e a API só aceita true e false.
perl -pi -e 's/(booleanFormatForQueryString = self::)BOOLEAN_FORMAT_INT/$1BOOLEAN_FORMAT_STRING/' php/lib/Configuration.php

# Por padrão, o Ruby e o Python enviam datas fora do ISO 8601: "2026-12-01 03:00:00 UTC" e "+0000", sem os dois-pontos.
perl -pi -e 's/local_body\.to_json/format_times(local_body).to_json/' ruby/lib/payzu-pix/api_client.rb
perl -0pi -e 's/\.strftime\(\s*self\.api_client\.configuration\.datetime_format\s*\)/.isoformat()/g' python/payzu_pix/api/*.py
