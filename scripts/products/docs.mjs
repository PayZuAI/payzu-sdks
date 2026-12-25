// Escreve o README.md e o AGENTS.md de um SDK gerado.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const errorField = (path, access) => path.split('.').map(access).join('');

const LANGUAGES = {
  nodejs: {
    name: 'Node.js',
    fence: 'js',
    example: 'node.mjs',
    requires: 'Node.js 18 ou superior',
    requiresEn: 'Node.js 18 or later',
    install: ({ npm }) => ['bash', `npm install ${npm}`],
    error: ({ npm, guide }) => `import { ResponseError } from '${npm}';

try {
  // chamada
} catch (error) {
  if (!(error instanceof ResponseError)) throw error;
  const body = await error.response.json();
  console.error(error.response.status, body.${guide.errorCode});
}`,
  },
  python: {
    name: 'Python',
    fence: 'python',
    example: 'python.py',
    requires: 'Python 3.10 ou superior',
    requiresEn: 'Python 3.10 or later',
    install: ({ pypi }) => ['bash', `pip install ${pypi}`],
    error: ({ python, guide }) => `import json

try:
    ...  # chamada
except ${python}.ApiException as error:
    print(error.status, json.loads(error.body)${errorField(guide.errorCode, (key) => `["${key}"]`)})`,
  },
  php: {
    name: 'PHP',
    fence: 'php',
    example: 'php.php',
    requires: 'PHP 8.1 ou superior',
    requiresEn: 'PHP 8.1 or later',
    install: ({ composer }) => ['bash', `composer require ${composer}`],
    error: ({ phpNamespace, guide }) => `try {
    // chamada
} catch (\\${phpNamespace}\\ApiException $error) {
    $body = json_decode($error->getResponseBody());
    echo $error->getCode(), ' ', $body${errorField(guide.errorCode, (key) => `->${key}`)}, PHP_EOL;
}`,
  },
  ruby: {
    name: 'Ruby',
    fence: 'ruby',
    example: 'ruby.rb',
    requires: 'Ruby 3.0 ou superior',
    requiresEn: 'Ruby 3.0 or later',
    install: ({ gem }) => ['bash', `gem install ${gem}`],
    error: ({ module, guide }) => `begin
  # chamada
rescue ${module}::ApiError => error
  body = JSON.parse(error.response_body)
  warn "#{error.code} #{body${errorField(guide.errorCode, (key) => `['${key}']`)}}"
end`,
  },
  java: {
    name: 'Java',
    fence: 'java',
    example: 'Example.java',
    requires: 'Java 11 ou superior',
    requiresEn: 'Java 11 or later',
    install: ({ mavenGroup, maven, version }) => [
      'xml',
      `<dependency>
  <groupId>${mavenGroup}</groupId>
  <artifactId>${maven}</artifactId>
  <version>${version}</version>
</dependency>`,
    ],
    error: () => `try {
  // chamada
} catch (ApiException error) {
  System.err.println(error.getCode() + " " + error.getResponseBody());
}`,
  },
  go: {
    name: 'Go',
    fence: 'go',
    example: 'example.go',
    requires: 'Go 1.23 ou superior',
    requiresEn: 'Go 1.23 or later',
    install: ({ repository }) => ['bash', `go get github.com/payzu/${repository}-go`],
    error: ({ goPackage }) => `var apiError *${goPackage}.GenericOpenAPIError
if errors.As(err, &apiError) {
	fmt.Println(response.StatusCode, string(apiError.Body()))
}`,
  },
};

const block = (fence, text) => `\`\`\`${fence}\n${text.trim()}\n\`\`\``;
const apisOf = (contract) => [...new Set(Object.values(contract.paths).flatMap((path) => Object.values(path).flatMap(({ tags }) => tags ?? [])))];

export const writeDocs = (language, product, home, contract) => {
  const { name, fence, example, requires, requiresEn, install, error } = LANGUAGES[language];
  const { title, description, docs, support, guide } = product;
  // Endereço inteiro, porque o README também aparece nas páginas dos registros.
  const repository = `https://github.com/payzu/${product.repository}-${language.replace('nodejs', 'node')}`;
  const sample = block(fence, readFileSync(join(home, 'examples', example), 'utf8'));
  const installation = block(...install(product));
  const errors = block(fence, error(product));
  const classes = apisOf(contract).map((api) => `\`${api}${language === 'go' ? 'API' : 'Api'}\``).join(', ');

  const readme = `# ${title} para ${name}

SDK oficial da API ${title}: ${description}.

IA: leia o [AGENTS.md](${repository}/blob/main/AGENTS.md).

## Instalação

${installation}

${requires}.

## Primeira chamada

${sample}

${guide.amounts}

## Ambientes

| Ambiente | Endereço |
|---|---|
${guide.sandbox ? `| Teste | \`${guide.sandbox}\` |\n` : ''}| Produção | \`${guide.production}\` |

${guide.sandbox ? 'Cada ambiente tem a sua chave.' : guide.noSandbox ?? 'Não há ambiente de teste: toda chamada age na conta de verdade.'}

## Erros

${errors}

Decida pelo código, que não muda, e não pela mensagem.

## Classes

${classes}.

As operações e os campos de cada uma estão em [docs](${repository}/tree/main/docs).

## Documentação

[${docs.replace('https://', '')}](${docs})

## Licença

MIT
`;

  const agents = `# ${title} for ${name}: guide for AI agents

Official ${name} SDK for ${guide.about}. It runs on a server: the key never goes to a browser or an app.

## Install

${installation}

${requiresEn}.

## First call

${sample}

- Key: environment variable \`${guide.tokenEnv}\`. Never write it in the code.
${guide.sandbox ? `- Sandbox: \`${guide.sandbox}\`\n` : ''}- Production: \`${guide.production}\`

## Rules

${guide.rules.map((rule, index) => `${index + 1}. ${rule}`).join('\n')}

## Classes

${classes}. The folder \`docs\` has every operation and field.

## Errors

${errors}

Decide by \`${guide.errorCode}\`, not by the message. Support: ${support}

| Code | What to do |
|---|---|
${guide.errors.map(([code, action]) => `| \`${code}\` | ${action} |`).join('\n')}

## Read more

${guide.read.map((item) => `- ${item}`).join('\n')}

## Working on this code

- Everything is generated from the public OpenAPI. Do not edit it.
- This repository receives one release at a time and does not take issues or pull requests.
`;

  return { 'README.md': readme, 'AGENTS.md': agents, 'GEMINI.md': '@./AGENTS.md\n' };
};
