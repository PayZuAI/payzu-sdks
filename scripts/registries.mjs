// Lista, em JSON, cada pacote que tem versão nova no projeto público e ainda não a tem no registro.
// Uso: GH_TOKEN=... node scripts/registries.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const productsFolder = join(import.meta.dirname, '../products');
const products = readdirSync(productsFolder).map((name) => JSON.parse(readFileSync(join(productsFolder, name, 'product.json'), 'utf8')));
// Os pacotes npm do Onboarding saem do repositório dele.
const onboarding = {
  repository: 'payzu-onboarding',
  pypi: 'payzu-onboarding',
  gem: 'payzu-onboarding',
  mavenGroup: 'br.com.payzu',
  maven: 'payzu-onboarding',
  composer: 'payzu/onboarding',
};

const get = (url, headers) => fetch(url, { headers, signal: AbortSignal.timeout(30_000) });

const find = async (url, headers) => {
  const response = await get(url, headers);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${url} respondeu ${response.status}.`);
  return response;
};

const exists = async (url) => Boolean(await find(url));

const REGISTRIES = {
  npm: { language: 'node', has: (name, version) => exists(`https://registry.npmjs.org/${name}/${version}`) },
  pypi: { language: 'python', has: (name, version) => exists(`https://pypi.org/pypi/${name}/${version}/json`) },
  gem: { language: 'ruby', has: (name, version) => exists(`https://rubygems.org/api/v2/rubygems/${name}/versions/${version}.json`) },
  maven: {
    language: 'java',
    has: (name, version, { mavenGroup }) =>
      exists(`https://repo1.maven.org/maven2/${mavenGroup.replaceAll('.', '/')}/${name}/${version}/${name}-${version}.pom`),
  },
  composer: {
    language: 'php',
    has: async (name, version) => {
      const response = await find(`https://repo.packagist.org/p2/${name}.json`);
      const versions = (await response?.json())?.packages[name] ?? [];
      return versions.some((item) => item.version === version);
    },
  },
};

const latestTag = async (repository) => {
  const headers = { authorization: `Bearer ${process.env.GH_TOKEN}` };
  const response = await find(`https://api.github.com/repos/payzu/${repository}/releases/latest`, headers);
  return response && (await response.json()).tag_name;
};

const missingFrom = async (product, registry) => {
  const { language, has } = REGISTRIES[registry];
  const repository = `${product.repository}-${language}`;
  const tag = await latestTag(repository);
  if (!tag || (await has(product[registry], tag, product))) return [];
  return [{ registry, package: product[registry], repository, tag }];
};

const packages = [...products, onboarding].flatMap((product) =>
  Object.keys(REGISTRIES)
    .filter((registry) => product[registry])
    .map((registry) => missingFrom(product, registry)),
);
console.log(JSON.stringify((await Promise.all(packages)).flat()));
