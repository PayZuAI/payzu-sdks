// Lê e escreve cada amostra com os modelos do SDK. Uso: models.mjs <amostras> <resultado> <pacote>
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const [samples, results, entry] = process.argv.slice(2);
const sdk = createRequire(import.meta.url)(entry);

const convert = (model, sample) => {
  try {
    return { value: sdk[`${model}ToJSON`](sdk[`${model}FromJSON`](sample)) };
  } catch (error) {
    return { error: String(error) };
  }
};

const models = Object.entries(JSON.parse(readFileSync(samples, 'utf8')));
const output = models.map(([model, cases]) => [
  model,
  Object.fromEntries(Object.entries(cases).map(([name, sample]) => [name, convert(model, sample)])),
]);
writeFileSync(results, JSON.stringify(Object.fromEntries(output)));
