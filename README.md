# PayZu SDKs

SDKs oficiais das APIs PayZu e PayzuCell, gerados dos contratos publicados em [docs.payzu.com.br](https://docs.payzu.com.br) e [docs.payzucell.com.br](https://docs.payzucell.com.br).

IA: leia o [AGENTS.md](AGENTS.md).

## Pix

| Linguagem | Pacote | Instalação |
| --------- | ------ | ---------- |
| Node.js   | [`@payzu/pix`](https://www.npmjs.com/package/@payzu/pix) | `npm install @payzu/pix` |
| Python    | [`payzu-pix`](https://pypi.org/project/payzu-pix/) | `pip install payzu-pix` |
| PHP       | [`payzu/pix`](https://packagist.org/packages/payzu/pix) | `composer require payzu/pix` |
| Ruby      | [`payzu-pix`](https://rubygems.org/gems/payzu-pix) | `gem install payzu-pix` |
| Java      | [`br.com.payzu:payzu-pix`](https://central.sonatype.com/artifact/br.com.payzu/payzu-pix) | Maven ou Gradle |
| Go        | `github.com/PayZuAI/payzu-sdks/go/v4` | `go get github.com/PayZuAI/payzu-sdks/go/v4` |

## Gateway, Câmbio e Conta Hub

| Linguagem | Gateway | Câmbio | Conta Hub |
| --------- | ------- | ------ | --------- |
| Node.js   | `npm install @payzu/gateway` | `npm install @payzu/exchange` | `npm install @payzu/hub` |
| Python    | `pip install payzu-gateway` | `pip install payzu-exchange` | `pip install payzu-hub` |
| PHP       | `composer require payzu/gateway` | `composer require payzu/exchange` | `composer require payzu/hub` |
| Ruby      | `gem install payzu-gateway` | `gem install payzu-exchange` | `gem install payzu-hub` |
| Java      | `br.com.payzu:payzu-gateway` | `br.com.payzu:payzu-exchange` | `br.com.payzu:payzu-hub` |
| Go        | `go get github.com/payzu/payzu-gateway-go` | `go get github.com/payzu/payzu-exchange-go` | `go get github.com/payzu/payzu-hub-go` |

## PayzuCell

| Linguagem | Instalação |
| --------- | ---------- |
| Node.js   | `npm install payzucell` |
| Python    | `pip install payzucell` |
| PHP       | `composer require payzucell/payzucell` |
| Ruby      | `gem install payzucell` |
| Java      | `br.com.payzucell:payzucell` |
| Go        | `go get github.com/payzu/payzucell-go` |

## Uso rápido do Pix (Node.js)

```ts
import { PayZu } from '@payzu/pix';

const payzu = new PayZu({ token: process.env.PAYZU_TOKEN });

const charge = await payzu.pix.create({
  amount: 99.9,
  clientReference: 'order-1234',
  callbackUrl: 'https://seusite.com.br/webhooks/payzu',
});
```

Veja o [README do SDK Node.js](./nodejs/README.md) para a lista completa de métodos, autenticação e tratamento de erros.

## Arquitetura

O SDK Node.js tem duas camadas: uma facade escrita à mão (`nodejs/src`), que é o contrato estável do pacote, e um core gerado pelo OpenAPI Generator (`nodejs/src/generated`). As demais linguagens são 100% geradas. Nunca edite código gerado à mão: a configuração de cada linguagem fica em `config/` e os templates próprios em `templates/`.

Os SDKs aceitam valor de enum que ainda não está no spec sem falhar a leitura da resposta, para que um valor novo na API não quebre a integração.

Gateway, Câmbio, Conta Hub e PayzuCell (`cell`) ficam em `products/`. Cada pasta tem o contrato (`openapi.json`), os nomes dos pacotes (`product.json`) e o exemplo do guia em cada linguagem. O código gerado não é versionado aqui:

```sh
node scripts/products/generate.mjs products/gateway nodejs   # escreve em products/gateway/build/nodejs
node tests/products/check.mjs products/gateway nodejs        # compila, confere os modelos e roda o exemplo
```

## Sincronização

Todo dia, o workflow `generate.yml` baixa os contratos publicados, gera de novo os SDKs do Pix e abre PR quando algo muda.

## Release

### Pix

Uma release `X.Y.Z` no GitHub publica Node, Python, Ruby e Java na mesma versão (`publish.yml`). O PHP sai pelo repositório espelho [PayZuAI/payzu-php](https://github.com/PayZuAI/payzu-php), que o Packagist lê: o workflow de lá copia a pasta `php/` de cada release daqui e cria a mesma tag. O Go usa a tag `go/vX.Y.Z`, que o mesmo `publish.yml` cria; a cada versão maior, o caminho do módulo muda (`/go/v2`, `/go/v3`, `/go/v4`).

### Gateway, Câmbio, Conta Hub e PayzuCell

Troque `version` em `products/<produto>/product.json` e escreva as notas no `CHANGELOG.md` da pasta. Quando o PR entra na `main`:

1. `products.yml` gera, confere e cria a release `<produto>-X.Y.Z`, com um pacote por linguagem.
2. Cada linguagem ganha um commit e a tag da versão no projeto público dela, em [github.com/payzu](https://github.com/payzu).
3. `registries.yml`, de hora em hora, publica no npm, PyPI, RubyGems, Maven Central e Packagist o que os projetos públicos têm e os registros ainda não. Os pacotes de servidor do Onboarding saem por aqui também.

Uma gem nova precisa antes de um [publicador pendente](https://rubygems.org/profile/oidc/pending_trusted_publishers) no RubyGems, com este repositório e o workflow `registries.yml`.

## Documentação

- Doc: [docs.payzu.com.br](https://docs.payzu.com.br)
- Contrato do Pix: [openapi.json](./openapi.json)

## Suporte

[suporte.payzu.com.br](https://suporte.payzu.com.br)
