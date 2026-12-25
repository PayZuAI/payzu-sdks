// Gera os SDKs de um produto a partir do contrato público dele.
// Uso: node scripts/products/generate.mjs <pasta do produto> [linguagem...]
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { prepareContract } from './contract.mjs';
import { writeDocs } from './docs.mjs';

const root = join(import.meta.dirname, '../..');
const [folder, ...only] = process.argv.slice(2);
if (!folder) throw new Error('Informe a pasta do produto, por exemplo products/gateway.');

const home = resolve(folder);
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const product = readJson(join(home, 'product.json'));
const work = mkdtempSync(join(tmpdir(), 'sdk-'));
const { version, title, description, docs, organization } = product;
const globalProperties = { apis: '', models: '', supportingFiles: '', apiTests: 'false', modelTests: 'false' };
const summary = (language) => `SDK oficial ${language} da API ${title}: ${description}.`;

const languages = {
  nodejs: {
    generatorName: 'typescript-fetch',
    additionalProperties: {
      npmName: product.npm, npmVersion: version, supportsES6: true, withInterfaces: true, typescriptThreePlus: true, importFileExtension: '.js',
    },
  },
  python: {
    generatorName: 'python',
    // `from` é palavra reservada, e o gerador inventaria `var_from`.
    parameterNameMappings: { from: 'from_' },
    additionalProperties: { packageName: product.python, projectName: product.pypi, packageVersion: version },
  },
  php: {
    generatorName: 'php',
    additionalProperties: {
      composerPackageName: product.composer, invokerPackage: product.phpNamespace, packageName: product.module, artifactVersion: version,
      artifactUrl: docs, licenseName: 'MIT', developerOrganization: organization.name, developerOrganizationUrl: organization.url,
    },
  },
  ruby: {
    generatorName: 'ruby',
    additionalProperties: {
      gemName: product.gem, moduleName: product.module, gemVersion: version, gemLicense: 'MIT', gemAuthor: organization.name,
      gemAuthorEmail: organization.email, gemHomepage: docs, gemSummary: `SDK oficial Ruby da API ${title}`,
      gemDescription: summary('Ruby'), gemRequiredRubyVersion: '>= 3.0', library: 'faraday',
    },
  },
  java: {
    generatorName: 'java',
    additionalProperties: {
      // Sem containerDefaultToNull, a lista que o cliente não informou vai como [] e apaga a que estava salva.
      enumUnknownDefaultCase: true, containerDefaultToNull: true, useSingleRequestParameter: true, library: 'native', groupId: product.mavenGroup, artifactId: product.maven, artifactVersion: version,
      artifactDescription: summary('Java'), artifactUrl: docs, invokerPackage: product.javaPackage, apiPackage: `${product.javaPackage}.api`,
      modelPackage: `${product.javaPackage}.model`, licenseName: 'MIT', licenseUrl: 'https://opensource.org/licenses/MIT', developerName: organization.name,
      developerEmail: organization.email, developerOrganization: organization.name, developerOrganizationUrl: organization.url,
      scmConnection: `scm:git:https://github.com/payzu/${product.repository}-java.git`,
      scmDeveloperConnection: `scm:git:https://github.com/payzu/${product.repository}-java.git`,
      scmUrl: `https://github.com/payzu/${product.repository}-java`, hideGenerationTimestamp: true,
    },
  },
  go: {
    generatorName: 'go',
    // O padrão, float32, perde centavos a partir de R$ 131.072,00.
    typeMappings: { float: 'float64', number: 'float64' },
    nameMappings: product.goNames,
    additionalProperties: { enumUnknownDefaultCase: true, packageName: product.goPackage, packageVersion: version },
  },
};

const editFiles = (path, pattern, edit) => {
  const names = readdirSync(path, { recursive: true }).filter((name) => pattern.test(name));
  const changed = names.filter((name) => {
    const file = join(path, name);
    const before = readFileSync(file, 'utf8');
    const after = edit(before);
    if (after !== before) writeFileSync(file, after);
    return after !== before;
  });
  if (changed.length === 0) throw new Error(`O gerador mudou: a correção de ${path} não achou o que trocar.`);
};

// O que o gerador faz diferente do que a API aceita ou devolve.
const corrections = {
  // Por padrão, o modelo recusa a resposta inteira quando a API acrescenta um campo.
  go: (output) => editFiles(output, /^model_.*\.go$/, (text) => text.replace(/^.*decoder\.DisallowUnknownFields\(\).*\n/gm, '')),
  php: (output) => {
    // Por padrão, os filtros de sim ou não vão como 1 e 0, e a API só aceita true e false.
    editFiles(join(output, 'lib'), /^Configuration\.php$/, (text) => text.replace('= self::BOOLEAN_FORMAT_INT', '= self::BOOLEAN_FORMAT_STRING'));
    // Por padrão, as datas saem sem os milésimos.
    editFiles(join(output, 'lib'), /^ObjectSerializer\.php$/, (text) => text.replace('$dateTimeFormat = \\DateTime::ATOM', '$dateTimeFormat = \\DateTime::RFC3339_EXTENDED'));
    // O Packagist lê a versão da tag, e os testes não vão no pacote.
    editFiles(output, /^composer\.json$/, (text) => {
      const { version: _, 'require-dev': __, 'autoload-dev': ___, ...composer } = JSON.parse(text);
      return `${JSON.stringify({ ...composer, name: product.composer, description: summary('PHP'), keywords: product.keywords }, null, 4)}\n`;
    });
  },
  // Por padrão, o texto do formulário com arquivo sai em ISO-8859-1.
  java: (output) => {
    const usesForms = Object.values(spec.paths).flatMap(Object.values).some(({ requestBody }) => requestBody?.content['multipart/form-data']);
    if (!usesForms) return;
    editFiles(join(output, 'src/main/java'), /Api\.java$/, (text) =>
      text.replace(/(addTextBody\(.*\.toString\(\))\)/g, '$1, org.apache.http.entity.ContentType.TEXT_PLAIN.withCharset(java.nio.charset.StandardCharsets.UTF_8))'),
    );
  },
  ruby: (output) => {
    const edit = (pattern, from, to) => editFiles(join(output, 'lib'), pattern, (text) => text.replaceAll(from, to));
    // Por padrão, as datas saem fora do ISO 8601: "2026-12-01 03:00:00 UTC" e "+0000", sem os dois-pontos.
    edit(/api_client\.rb$/, 'local_body.to_json', 'format_times(local_body).to_json');
    // Por padrão, a credencial que o cliente não informou vai vazia, por cima da que ele informou.
    edit(/api_client\.rb$/, 'next unless auth_setting', 'next unless auth_setting && auth_setting[:value]');
    edit(/configuration\.rb$/, 'value: "Bearer #{access_token_with_refresh}"', 'value: access_token_with_refresh&.then { |token| "Bearer #{token}" }');
    if (Object.values(spec.components.securitySchemes).some(({ scheme }) => scheme === 'basic')) {
      edit(/configuration\.rb$/, 'value: basic_auth_token', 'value: username && basic_auth_token');
    }
  },
  python: (output) => {
    editFiles(output, /^pyproject\.toml$/, (text) => {
      const dependencies = text.match(/^dependencies = \[\n[\s\S]*?\n\]/m)[0];
      return `[project]
name = "${product.pypi}"
version = "${version}"
description = "${summary('Python')}"
authors = [{ name = "${organization.name}", email = "${organization.email}" }]
license = "MIT"
license-files = ["LICENSE"]
readme = "README.md"
keywords = ${JSON.stringify(product.keywords)}
requires-python = ">=3.10"
${dependencies}

[project.urls]
Documentation = "${docs}"
Repository = "https://github.com/payzu/${product.repository}-python"

[build-system]
requires = ["setuptools>=77"]
build-backend = "setuptools.build_meta"

[tool.setuptools.packages.find]
include = ["${product.python}*"]
`;
    });
    const usesDates = readdirSync(join(output, product.python, 'api')).some((name) =>
      readFileSync(join(output, product.python, 'api', name), 'utf8').includes('datetime_format'),
    );
    if (!usesDates) return;
    editFiles(join(output, product.python, 'api'), /\.py$/, (text) =>
      text.replace(/\.strftime\(\s*self\.api_client\.configuration\.datetime_format\s*\)/g, '.isoformat()'),
    );
  },
};

// O que o gerador deixa e não serve a quem instala.
const LEFTOVERS = {
  common: ['.openapi-generator', '.openapi-generator-ignore', '.travis.yml', 'git_push.sh'],
  nodejs: [],
  python: ['.github', '.gitlab-ci.yml', 'setup.py', 'setup.cfg', 'tox.ini', 'requirements.txt', 'test-requirements.txt'],
  php: ['.php-cs-fixer.dist.php', 'phpunit.xml.dist'],
  ruby: ['.gitlab-ci.yml', '.rspec', '.rubocop.yml', 'Rakefile', 'spec'],
  java: ['.github', 'api', 'build.gradle', 'build.sbt', 'gradle', 'gradle.properties', 'gradlew', 'gradlew.bat', 'settings.gradle'],
  go: ['api'],
};

const nodeManifest = () => ({
  name: product.npm,
  version,
  description: summary('Node.js'),
  keywords: product.keywords,
  homepage: docs,
  bugs: product.support,
  license: 'MIT',
  author: `${organization.name} <${organization.email}>`,
  repository: { type: 'git', url: `git+https://github.com/payzu/${product.repository}-node.git` },
  main: './dist/index.js',
  module: './dist/esm/index.js',
  types: './dist/index.d.ts',
  exports: {
    '.': {
      import: { types: './dist/esm/index.d.ts', default: './dist/esm/index.js' },
      require: { types: './dist/index.d.ts', default: './dist/index.js' },
    },
    './package.json': './package.json',
  },
  files: ['dist', 'docs', 'AGENTS.md', 'CHANGELOG.md'],
  sideEffects: false,
  engines: { node: '>=18' },
  publishConfig: { access: 'public' },
  scripts: {
    build: `tsc && tsc -p tsconfig.esm.json && node -e "fs.writeFileSync('dist/esm/package.json', JSON.stringify({ type: 'module' }))"`,
    prepack: 'npm run build',
    test: `node -e "require('${product.npm}')" && node --input-type=module -e "await import('${product.npm}')"`,
  },
  devDependencies: { typescript: '^5.9.0' },
});

const finishPackage = (language, output, spec) => {
  for (const path of [...LEFTOVERS.common, ...LEFTOVERS[language]]) rmSync(join(output, path), { recursive: true, force: true });
  if (language === 'nodejs') writeFileSync(join(output, 'package.json'), `${JSON.stringify(nodeManifest(), null, 2)}\n`);
  for (const [name, text] of Object.entries(writeDocs(language, product, home, spec))) writeFileSync(join(output, name), text);
  copyFileSync(join(home, 'CHANGELOG.md'), join(output, 'CHANGELOG.md'));
  const license = readFileSync(join(root, 'nodejs/LICENSE'), 'utf8').replace(/^(Copyright .* 2026) .*/m, `$1 ${organization.legalName}`);
  writeFileSync(join(output, 'LICENSE'), license);
};

// Os avisos chegam no servidor de quem integra: o SDK traz os modelos deles, e não uma chamada.
const { webhooks: _, ...spec } = prepareContract(readJson(join(home, 'openapi.json')), product);
const contract = join(work, 'openapi.json');
writeFileSync(contract, JSON.stringify(spec));

const unknown = only.find((language) => !Object.hasOwn(languages, language));
if (unknown) throw new Error(`Linguagem desconhecida: ${unknown}. Use ${Object.keys(languages).join(', ')}.`);

for (const language of only.length > 0 ? only : Object.keys(languages)) {
  const output = join(home, 'build', language);
  const repository = `${product.repository}-${language.replace('nodejs', 'node')}`;
  const config = { gitUserId: 'payzu', gitRepoId: repository, httpUserAgent: `${repository}/${version}`, ...languages[language], globalProperties };
  if (language !== 'nodejs') config.templateDir = join(root, 'templates', language);
  const configFile = join(work, `${language}.json`);
  writeFileSync(configFile, JSON.stringify(config));
  rmSync(output, { recursive: true, force: true });
  execFileSync('npx', ['--yes', '@openapitools/openapi-generator-cli@2.39.1', 'generate', '-i', contract, '-c', configFile, '-o', output], {
    cwd: root,
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  corrections[language]?.(output);
  finishPackage(language, output, spec);
}
rmSync(work, { recursive: true });
