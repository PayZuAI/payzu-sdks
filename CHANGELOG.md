# Changelog

## 4.4.3

### Correção

- Java: a lista que você não informa deixa de ir como `[]`. Antes, `new WebhookUpdateRequest().active(true)` enviava também `"events":[]`, e o webhook ficava sem nenhum evento. Para esvaziar uma lista, informe `List.of()`.
- Java: uma lista ou um mapa que a API não devolveu vem como `null`, e não mais vazio. Confira antes de percorrer.
- Java: a defesa de uma infração chega com acentos e símbolos. Antes, `“`, `€` e outros viravam `?`. O envio sem arquivo deixa de dar `NullPointerException`.
- Java: os exemplos da pasta `docs` compilam.
- PHP: as chamadas com corpo deixam de gerar o aviso de função obsoleta com as versões novas do Guzzle.
- Go: atualize com `go get github.com/PayZuAI/payzu-sdks/go/v4@v4.4.3`.

## 4.4.2

### Correção

- Go: os filtros por valor nas consultas (`Amount`, `AmountMin`, `AmountMax`, `AmountFrom` e `AmountTo`) perdiam centavos a partir de R$ 131.072,00. Filtrar por `150000.01` buscava `150000.02`. O valor enviado e o valor lido já estavam certos na 4.4.1.
- PHP: os filtros de data aceitam `\DateTime`, como a documentação indica. Antes, a chamada falhava com `Object of class DateTime could not be converted to string`. Data em texto continua funcionando.
- PHP: os filtros e o corpo do pedido também aceitam `\DateTimeImmutable`. Antes, a data no corpo ia vazia.
- PHP: os filtros de sim ou não vão como `true` e `false`. Antes, iam como `1` e `0`, e a API recusava `$has_qr_code`, `$has_error` e `$grouped`.
- Python e Ruby: as datas vão no formato ISO 8601, como `2026-12-01T00:00:00-03:00`. Antes, os filtros de data em Python e em Ruby, e as datas no corpo do pedido em Ruby, saíam em outro formato, que o sandbox recusava.
- Python: a opção `datetime_format` da configuração deixa de valer nos filtros de data.
- Go: atualize com `go get github.com/PayZuAI/payzu-sdks/go/v4@v4.4.2`.

## 4.4.1

### Correção

- Go: valores a partir de R$ 131.072,00 podiam perder centavos, na leitura e no envio. Um saque de `150000.01` saía como `150000.02`. Os campos de valor passam de `float32` para `float64`.
- Go: se o seu código declara esses valores como `float32`, troque por `float64` ao atualizar. Constantes, como em `NewPostPixRequest(150.75)`, não mudam.
- Go: atualize com `go get github.com/PayZuAI/payzu-sdks/go/v4@v4.4.1`.

## 4.4.0

### Novo

- Avisos de lote de saques: `WebhookEventType` ganha `WITHDRAW_BATCH_ITEM_REFUSED`, enviado quando um item do lote é recusado e não vira saque, e `WITHDRAW_BATCH_FINISHED`, enviado quando todos os itens foram processados ou recusados.
- Modelos `WithdrawBatchItemRefusedEvent`, com o motivo da recusa em `refusal`, e `WithdrawBatchFinishedEvent`, com a quantidade e o valor de cada situação em `summary`. São só modelos, para tipar o corpo que a PayZu envia ao seu endpoint: o SDK não chama essas rotas.
- `transactionId`, `transaction` e `processedAt` não entram em `WithdrawBatchItemRefusedEvent`, porque são sempre nulos nesse aviso.

### Outras mudanças

- Go: um campo que o SDK ainda não conhece deixa de causar erro na leitura da resposta ou do aviso. Antes, o modelo inteiro era recusado com `json: unknown field`.
- Go: atualize com `go get github.com/PayZuAI/payzu-sdks/go/v4@v4.4.0`.

## 4.3.0

### Sandbox

- O endereço do sandbox passa a ser `https://api.pix.sandbox.payzu.dev/v1`. O token de teste é gerado no painel Web, em **Desenvolvedores** › **Credenciais**, com **Sandbox** selecionado. O endereço anterior, `https://pix.sandbox.payzu.dev/v1`, foi desligado, e os tokens dele não valem no novo.

### Depuração e mensagens de erro

- Go: a depuração (`Debug`) registra só a operação, o status e a duração. Antes, registrava a requisição e a resposta inteiras, inclusive o token.
- PHP: a depuração (`setDebug`) registra só a operação, o status e a duração. Antes, registrava também os cabeçalhos, inclusive o token.
- Ruby: a depuração (`debugging`) registra só a operação, o status e a duração. Antes, registrava o corpo da requisição e o da resposta.
- PHP: a mensagem de `ApiException` deixa de trazer a URL chamada. O status, os cabeçalhos e o corpo da resposta continuam em `getCode()`, `getResponseHeaders()` e `getResponseBody()`.
- PHP: nas chamadas assíncronas, a falha de conexão sem resposta passa a chegar como `ApiException` com código 0.

### Outras mudanças

- Go, Java, PHP e Python: a versão que o pacote informa no próprio código volta a ser a publicada. Na 4.1.0 e na 4.2.0, aparecia 4.0.0.
- Go: atualize com `go get github.com/PayZuAI/payzu-sdks/go/v4@v4.3.0`.

## 4.2.0

### Novo

- CNPJ alfanumérico: `generatedDocument` de `PostPixRequest` (`POST /pix`), o filtro `document` de `GET /user/deposit-pending` e `GET /user/transactions` e o `cnpj` da allowlist (`GET /user/whitelist/cnpj`) passam a aceitar o formato `[0-9A-Z]{12}` + 2 dígitos. Python, PHP e Ruby deixam de recusar esse CNPJ antes de chamar a API.
- `ServiceFee` de `GET /user` traz as taxas da transferência interna: `internalTransferInFixed`, `internalTransferInPercent`, `internalTransferInMinimum`, `internalTransferOutFixed`, `internalTransferOutPercent` e `internalTransferOutMinimum`.
- `POST /pix` e `POST /withdraw` documentam a resposta 429 (limite de requisições).

## 4.1.0

- Python: o pacote passa a exigir Python 3.10 ou mais novo. Quem ainda usa Python 3.9 continua na 4.0.0.
- Python: `urllib3` passa a exigir 2.8.0 ou mais novo, que corrige falhas de segurança das versões anteriores.

## 4.0.0

### Mudanças incompatíveis

- Go: o módulo passa a ser `github.com/PayZuAI/payzu-sdks/go/v4`. Troque o caminho no `go get` e nos imports.
- `getUserDict` (`GET /user/dict`) sai de `KeysAndDICTApi` em todas as linguagens, porque a API não tem mais essa rota e responde 404. Use `getPixKey` (`GET /pix/key`), que devolve o titular com agência e conta.
- Node.js: `payzu.keys.dict()`, descontinuado na 3.2.0, sai. Use `payzu.keys.lookup(pixKey)`.
- `GetUser200Response` não traz mais `role`, nem o enum e os acessores dele. Quem lia o campo precisa tirar a leitura.
- `ReportJobAccepted`, a resposta de `POST /user/report`, troca `storageExpiresAt` por `expiresAt`, o mesmo nome da consulta do relatório. Leia `expiresAt`.
- `GET /user/infractions/{id}/defenses` devolve `DefenseListItem[]` no lugar de `Defense[]`. Os campos são os mesmos, mas os anexos da listagem não trazem `url`; para baixar um anexo, consulte a defesa por `GET /user/infractions/{infractionId}/defenses/{defenseId}`. No Node.js, `payzu.infractions.defenses()` passa a declarar `DefenseListItem[]`.
- `PostPixRequest.expiresIn` passa a ser inteiro, com mínimo de 60 segundos (Go `int32`, Java `Integer`, PHP `int`, Ruby `Integer`, Python `int`). Envie segundos inteiros; Python, PHP e Ruby recusam valor abaixo de 60 antes de chamar a API.
- `QRCodeReadResponse.createdAt` passa a ser texto em todas as linguagens (era data: Go `time.Time`, Java `OffsetDateTime`, PHP `\DateTime`, Ruby `Time`, Python `datetime`, Node.js `Date`), porque o horário pode vir sem fuso no QR Code. Quem usava o valor como data precisa convertê-lo.

### Novo

- `GET /user/pix-keys` (`AccountApi.getUserPixKeys`): chave Pix de recebimento da conta, com o titular e a instituição.
- `AllowlistApi`, com os CNPJs (`GET /user/whitelist/cnpj`) e as chaves Pix (`GET /user/whitelist/pix-key`) autorizados na conta, com filtros por período e situação e paginação por cursor.
- Node.js: as duas rotas acima ficam no core gerado, sem método na fachada `PayZu`. Use `new AccountApi(createConfiguration({ token }))` e `new AllowlistApi(createConfiguration({ token }))`.
- Modelos dos eventos de webhook, para tipar o corpo que a PayZu envia ao seu endpoint: `TransactionPendingEvent`, `TransactionCompletedEvent`, `TransactionCanceledEvent`, `TransactionExpiredEvent`, `TransactionWaitingForRefundEvent`, `TransactionRefundedEvent`, `TransactionErrorEvent` e `InfractionChangedEvent` (com `InfractionChangedData`). São só modelos: o SDK não chama essas rotas.
- Valores novos de enum: `Transaction.method` aceita `BANK_SLIP` e `TED`; `Refund.reason` e `Transaction.refundReason` aceitam `DENY_COMPANY_DEPOSIT` e `ADMIN_REQUEST`.

### Outras mudanças

- Respostas de erro documentadas com `ApiError`: 403 nas consultas, 409 nos saques, 410 na leitura de QR Code e no saque por QR Code e 424 no estorno. O `POST /internal-transfer` deixa de documentar o 404.
- O sandbox `https://pix.sandbox.payzu.dev/v1` entra como segundo servidor da configuração em Go, PHP, Python e Ruby. Em Java e Node.js, o endereço do sandbox se informa na configuração do cliente. O padrão continua `https://api.pix.payzu.com.br/v1`.
- Os filtros `amountMin` e `amountMax` de infrações passam a ter mínimo de 0,01, conferido antes da chamada em Python, PHP e Ruby.
- `url` de `WebhookCreateRequest` e `WebhookUpdateRequest` passa a exigir `http://` ou `https://`, conferido antes da chamada em Python, PHP e Ruby.
- As descrições do código gerado e da documentação de cada linguagem passam a ser em português.
- Java: Jackson 2.21.7.

## 3.2.0

### Outras mudanças

- O endereço padrão da API passa a ser `https://api.pix.payzu.com.br/v1` em todas as linguagens (era `https://api.payzu.processamento.com/v1`). É a mesma API, que responde igual nos dois endereços; o antigo fica no ar só durante a migração. Quem já informa o endereço na configuração do cliente não é afetado. Quem libera a saída por nome de host precisa liberar `api.pix.payzu.com.br`.
- Node.js: `payzu.keys.dict()` fica descontinuado. A API não tem mais `GET /user/dict` e responde 404 a essa rota. Na primeira chamada o método emite um `DeprecationWarning` (código `PAYZU_KEYS_DICT`) e segue devolvendo o erro da API como `PayZuError`. Use `payzu.keys.lookup()`, que consulta `GET /pix/key` e devolve o titular com agência e conta. O método sai na próxima versão major.

## 3.1.0

### Outras mudanças

- Node.js: o pacote passa a se chamar `@payzu/pix`, na organização PayZu do npm. `payzu-pix` fica marcado como descontinuado apontando para o nome novo; código e API iguais. Os pacotes dos outros registros não mudam de nome.

## 3.0.0

### Mudanças incompatíveis

- `GetUser200Response` não traz mais `allowWithdraw` e `allowDeposit`, nem os acessores deles, porque o `GET /user` da API parou de devolver os dois campos. Quem lia esses campos precisa tirar a leitura: com o SDK 2.x eles já chegavam vazios.
- Go: o módulo passa a ser `github.com/PayZuAI/payzu-sdks/go/v3`.

### Outras mudanças

- O código gerado acompanha o OpenAPI publicado em docs.payzu.com.br, que estava à frente deste repositório. Mudam só textos: filtros `dateFrom` e `dateTo` dos relatórios, limites de arquivo da defesa de infração e exemplos de erro `PZS202` e `PZS206` do saque. A assinatura dos métodos é a mesma.
- Payload antigo com `allowWithdraw` e `allowDeposit` continua sendo lido sem erro em Python, Ruby e Java.

## 2.0.0

Todas as linguagens passam a sair na mesma versão. PHP, Ruby e Java ganham pacote publicado.

### Novo

- Rotas que faltavam no Node.js: `payzu.webhooks.*`, `payzu.refunds.create`, `payzu.keys.*`, `payzu.reports.bankStatements`, `bankStatement`, `pendingDeposits`, `pendingDeposit` e `summary`, `payzu.callbacks.resendWebhooks`, `resendByWebhook`, `createSecret` e `rotateSecret`.
- Rota `POST /user/callbacks/resend/webhook` em todas as linguagens.
- `POST /refund/{transactionId}` devolve a transação com `refunds[]`.
- Valor de enum fora do spec não quebra mais a leitura da resposta.

### Mudanças incompatíveis

- Os tipos gerados seguem o OpenAPI atual: filtros e enums mudaram (por exemplo, o filtro `needsManualReview` de infrações saiu, `Transaction.type` ganhou `LIQUIDATION` e `ADJUSTMENT` e o `groupBy` do resumo aceita só `day`).
- Go: o módulo passa a ser `github.com/PayZuAI/payzu-sdks/go/v2`.
- `getPixKey`, `getUserDict` e `postPixQrcodeRead` saíram de `WithdrawalsApi` para `KeysAndDICTApi` no código gerado. No Node.js, `payzu.withdraw.pixKey` e `payzu.withdraw.readQrCode` continuam funcionando.
