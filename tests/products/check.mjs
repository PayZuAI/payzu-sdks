// Compila um SDK gerado, passa cada modelo do contrato por ele e roda o exemplo do guia contra um servidor local.
// Uso: node tests/products/check.mjs <pasta do produto> <linguagem>
import { spawn } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { prepareContract } from '../../scripts/products/contract.mjs';
import { publishedExamples } from './examples.mjs';
import { writeGoTest } from './models_go.mjs';
import { createSamples } from './samples.mjs';

const [folder, language] = process.argv.slice(2);
if (!language) throw new Error('Uso: check.mjs <pasta do produto> <linguagem>');

const home = resolve(folder);
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));
const product = readJson(join(home, 'product.json'));
const published = readJson(join(home, 'openapi.json'));
const contract = prepareContract(published, product);
const samples = createSamples(contract);
for (const [model, examples] of Object.entries(publishedExamples(published, contract, product.webhookModel))) Object.assign(samples[model], examples);

const work = mkdtempSync(join(tmpdir(), 'check-'));
const [sdk, example, samplesFile, resultsFile] = ['sdk', 'example', 'samples.json', 'results.json'].map((name) => join(work, name));
const script = (name) => join(import.meta.dirname, name);
const python = join(work, 'venv/bin/python');
const jars = [join(sdk, 'target/classes'), join(sdk, 'target/dependency/*')].join(delimiter);
const goModule = `github.com/payzu/${product.repository}-go`;

const run = (command, args, options = {}) =>
  new Promise((done, fail) => {
    const env = { ...process.env, [product.guide.tokenEnv]: 'token', GEM_HOME: join(work, 'gems'), GOFLAGS: '-mod=mod', ...options.env };
    const child = spawn(command, args, { cwd: sdk, ...options, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', (data) => (output += data));
    child.stderr.on('data', (data) => (output += data));
    child.on('error', fail);
    child.on('close', (code) => (code === 0 ? done(output) : fail(new Error(`${command} ${args.join(' ')}\n${output.slice(-4000)}`))));
  });

const link = (target, path) => {
  mkdirSync(dirname(path), { recursive: true });
  symlinkSync(target, path);
};

const LANGUAGES = {
  nodejs: {
    file: 'node.mjs',
    build: async () => {
      await run('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts']);
      await run('npm', ['run', 'build']);
    },
    models: () => run('node', [script('models.mjs'), samplesFile, resultsFile, join(sdk, 'dist/index.js')]),
    example: () => {
      link(sdk, join(example, 'node_modules', product.npm));
      return run('node', ['node.mjs'], { cwd: example });
    },
  },
  python: {
    file: 'python.py',
    build: async () => {
      await run('python3', ['-m', 'venv', join(work, 'venv')]);
      await run(python, ['-m', 'pip', 'install', '-q', '.']);
    },
    models: () => run(python, [script('models.py'), samplesFile, resultsFile, product.python], { cwd: example }),
    example: () => run(python, ['python.py'], { cwd: example }),
  },
  php: {
    file: 'php.php',
    build: async () => {
      await run('composer', ['validate', '--strict']);
      await run('composer', ['install', '--no-dev', '--no-interaction', '--no-progress']);
    },
    models: () => run('php', [script('models.php'), samplesFile, resultsFile, join(sdk, 'vendor/autoload.php'), product.phpNamespace]),
    example: () => {
      link(join(sdk, 'vendor'), join(example, 'vendor'));
      return run('php', ['-d', 'error_reporting=-1', '-d', 'display_errors=1', 'php.php'], { cwd: example });
    },
  },
  ruby: {
    file: 'ruby.rb',
    build: async () => {
      await run('gem', ['build', `${product.gem}.gemspec`, '--output', join(work, 'sdk.gem')]);
      await run('gem', ['install', '--no-document', join(work, 'sdk.gem')]);
    },
    models: () => run('ruby', [script('models.rb'), samplesFile, resultsFile, product.gem, product.module], { cwd: example }),
    example: () => run('ruby', ['ruby.rb'], { cwd: example }),
  },
  java: {
    file: 'Example.java',
    build: () => run('mvn', ['-B', '-q', '-DskipTests', 'package', 'dependency:copy-dependencies']),
    models: () => run('java', ['-cp', jars, script('Models.java'), samplesFile, resultsFile, product.javaPackage]),
    example: () => run('java', ['-cp', jars, 'Example.java'], { cwd: example }),
  },
  go: {
    file: 'example.go',
    build: () => run('go', ['vet', './...']),
    models: () => {
      writeFileSync(join(sdk, 'models_test.go'), writeGoTest(product.goPackage, Object.keys(samples)));
      return run('go', ['test', '-run', 'TestModels', '.'], { env: { SAMPLES: samplesFile, RESULTS: resultsFile } });
    },
    example: async () => {
      await run('go', ['mod', 'init', 'example'], { cwd: example });
      await run('go', ['mod', 'edit', `-require=${goModule}@v0.0.0`, `-replace=${goModule}=${sdk}`], { cwd: example });
      return run('go', ['run', '.'], { cwd: example });
    },
  },
};

const isDate = (value) => typeof value === 'string' && /^\d{4}-\d\d-\d\dT/.test(value);
const isEmpty = (value) => value === null || value === undefined;

// Lista onde o que saiu difere do que entrou. Vazio e ausente valem o mesmo.
const compare = (before, after, path = '') => {
  if (isEmpty(before) && isEmpty(after)) return [];
  if (isEmpty(before) || isEmpty(after)) return [`${path}: ${JSON.stringify(before)} virou ${JSON.stringify(after)}`];
  if (typeof before === 'object' && typeof after === 'object') {
    const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
    return [...keys].flatMap((key) => compare(before[key], after[key], `${path}.${key}`));
  }
  const isSame = isDate(before) && isDate(after) ? Date.parse(before) === Date.parse(after) : before === after;
  return isSame ? [] : [`${path}: ${JSON.stringify(before)} virou ${JSON.stringify(after)}`];
};

const compareModels = () => {
  const results = readJson(resultsFile);
  return Object.entries(samples).flatMap(([model, cases]) =>
    Object.entries(cases).flatMap(([name, sample]) => {
      const { value, error } = results[model][name];
      // O campo desconhecido pode ficar de fora. O modelo só não pode recusar a resposta.
      const problems = error ? [error] : name === 'extra' ? [] : compare(sample, value);
      return problems.map((problem) => `${model} (${name}) ${problem}`);
    }),
  );
};

const routes = Object.entries(contract.paths).flatMap(([path, methods]) =>
  Object.entries(methods).map(([method, operation]) => ({
    method: method.toUpperCase(),
    pattern: new RegExp(`^${path.replace(/\{[^}]+\}/g, '[^/]+')}$`),
    operation,
  })),
);

// Responde como a API, com a amostra completa do modelo de cada rota, e anota o que faltou no pedido.
const problemsOfRequest = [];
let requests = 0;
const respond = (request, response) => {
  requests += 1;
  const { pathname } = new URL(request.url, 'http://localhost');
  const { operation } = routes.find(({ method, pattern }) => method === request.method && pattern.test(pathname)) ?? {};
  if (!operation) problemsOfRequest.push(`${request.method} ${pathname} não existe no contrato`);
  if (request.headers.authorization !== 'Bearer token') problemsOfRequest.push('a chave não foi enviada');
  const needsKey = operation?.parameters?.some(({ name }) => name === 'Idempotency-Key');
  if (needsKey && !request.headers['idempotency-key']) problemsOfRequest.push('a Idempotency-Key não foi enviada');
  const [status, answer] = Object.entries(operation?.responses ?? {}).find(([code]) => code.startsWith('2')) ?? [404];
  const model = answer?.content?.['application/json']?.schema.$ref?.split('/').pop();
  response.writeHead(Number(status), { 'content-type': 'application/json' });
  let body = '';
  request.on('data', (data) => (body += data));
  request.on('end', () => {
    if (operation?.requestBody && !body.startsWith('{"')) problemsOfRequest.push('o corpo não foi enviado');
    // Em algumas APIs, o corpo que termina em quebra de linha é recusado.
    if (body !== body.trimEnd()) problemsOfRequest.push('o corpo termina em espaço ou quebra de linha');
    response.end(JSON.stringify(samples[model]?.full ?? {}));
  });
};

const runExample = async ({ file, example: start }) => {
  const server = createServer(respond);
  await new Promise((ready) => server.listen(0, '127.0.0.1', ready));
  const address = `127.0.0.1:${server.address().port}`;
  const source = readFileSync(join(home, 'examples', file), 'utf8');
  const local = source
    .replace(/https:\/\/api\.[a-z.]+(\/api\/v1)?/, `http://${address}`)
    .replace(/config\.host = '.*'/, `config.scheme = 'http'\n  config.host = '${address}'`)
    .replace(/config\.base_path = '.*'/, "config.base_path = ''");
  writeFileSync(join(example, file), local);
  try {
    return await start();
  } finally {
    server.close();
  }
};

try {
  cpSync(join(home, 'build', language), sdk, { recursive: true });
  mkdirSync(example);
  writeFileSync(samplesFile, JSON.stringify(samples));
  const steps = LANGUAGES[language];
  await steps.build();
  await steps.models();
  const problems = compareModels();
  if (problems.length > 0) throw new Error(`${problems.length} diferenças nos modelos:\n${problems.slice(0, 20).join('\n')}`);
  const output = await runExample(steps);
  if (!output.trim()) throw new Error('O exemplo do guia não escreveu nada.');
  if (requests === 0) throw new Error('O exemplo do guia não chamou a API.');
  if (problemsOfRequest.length > 0) throw new Error(`No exemplo do guia, ${problemsOfRequest.join(', ')}.`);
  console.log(`${product.repository} ${language}: ${Object.keys(samples).length} modelos conferidos; exemplo: ${output.trim()}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
