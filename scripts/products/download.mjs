// Baixa o contrato publicado de cada produto. O product.json diz o que fica fora do SDK (omit) e o texto que muda (wording).
// Uso: node scripts/products/download.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const products = join(import.meta.dirname, '../../products');
const filterEntries = (object, keep) => Object.fromEntries(Object.entries(object).filter(keep));

const remove = (contract, omitted) => {
  for (const [path, operations] of Object.entries(contract.paths)) {
    contract.paths[path] = filterEntries(operations, ([, { operationId }]) => !omitted.includes(operationId));
  }
  contract.paths = filterEntries(contract.paths, ([, operations]) => Object.keys(operations).length > 0);
  contract.components.schemas = filterEntries(contract.components.schemas ?? {}, ([name]) => !omitted.includes(name));
};

const reword = (text, [from, to]) => {
  if (!text.includes(from)) throw new Error(`O contrato não traz mais "${from}". Tire do wording.`);
  return text.replaceAll(from, to);
};

for (const name of readdirSync(products)) {
  const { contract: url, omit = [], wording = {} } = JSON.parse(readFileSync(join(products, name, 'product.json'), 'utf8'));
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} respondeu ${response.status}.`);
  const contract = await response.json();
  remove(contract, omit);
  const text = Object.entries(wording).reduce(reword, JSON.stringify(contract, null, 2));
  writeFileSync(join(products, name, 'openapi.json'), `${text}\n`);
}
