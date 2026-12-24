# PayZuPix::WithdrawBatchFinishedEvent

## Properties

| Name | Type | Description | Notes |
| ---- | ---- | ----------- | ----- |
| **id** | **String** | Identificador do lote na PayZu. |  |
| **client_reference** | **String** | Referência do lote. |  |
| **amount** | **Float** | Valor total do lote, em reais. |  |
| **status** | **String** | &#x60;FINISHED&#x60;: todos os itens foram processados ou recusados. |  |
| **item_count** | **Integer** | Quantidade de itens do lote. |  |
| **summary** | [**WithdrawBatchFinishedEventSummary**](WithdrawBatchFinishedEventSummary.md) |  |  |
| **created_at** | **Time** | Data da criação do lote, em ISO 8601. |  |
| **queued_at** | **Time** | Data da entrada na fila de processamento. |  |
| **pending_at** | **Time** | Data do início do processamento. |  |
| **finished_at** | **Time** | Data do fim do processamento. |  |
| **updated_at** | **Time** | Data da última atualização do lote ou de um item dele. |  |

## Example

```ruby
require 'payzu-pix'

instance = PayZuPix::WithdrawBatchFinishedEvent.new(
  id: null,
  client_reference: null,
  amount: null,
  status: null,
  item_count: null,
  summary: null,
  created_at: null,
  queued_at: null,
  pending_at: null,
  finished_at: null,
  updated_at: null
)
```

