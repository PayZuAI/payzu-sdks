# PayZuPix::WithdrawBatchItemRefusedEvent

## Properties

| Name | Type | Description | Notes |
| ---- | ---- | ----------- | ----- |
| **id** | **String** | Identificador do item na PayZu. |  |
| **batch_id** | **String** | Identificador do lote. É o &#x60;id&#x60; do aviso &#x60;WITHDRAW_BATCH_FINISHED&#x60;. |  |
| **position** | **Integer** | Posição do item no lote. |  |
| **client_reference** | **String** | Referência do item. |  |
| **amount** | **Float** | Valor do item, em reais. |  |
| **pix_key** | **String** | Chave Pix de destino. |  |
| **pix_type** | **String** | Tipo da chave: &#x60;cpf&#x60;, &#x60;cnpj&#x60;, &#x60;email&#x60;, &#x60;phone&#x60; ou &#x60;evp&#x60; (chave aleatória). |  |
| **description** | **String** | Descrição informada no item. |  |
| **virtual_account** | **String** | A subconta virtual informada no item. |  |
| **status** | **String** | &#x60;REFUSED&#x60;: o item foi recusado e não virou saque. |  |
| **refusal** | [**WithdrawBatchItemRefusedEventRefusal**](WithdrawBatchItemRefusedEventRefusal.md) |  |  |
| **created_at** | **Time** | Data da criação do item, em ISO 8601. |  |
| **queued_at** | **Time** | Data da entrada na fila de processamento. |  |
| **refused_at** | **Time** | Data da recusa. |  |
| **updated_at** | **Time** | Data da última atualização do item. |  |

## Example

```ruby
require 'payzu-pix'

instance = PayZuPix::WithdrawBatchItemRefusedEvent.new(
  id: null,
  batch_id: null,
  position: null,
  client_reference: null,
  amount: null,
  pix_key: null,
  pix_type: null,
  description: null,
  virtual_account: null,
  status: null,
  refusal: null,
  created_at: null,
  queued_at: null,
  refused_at: null,
  updated_at: null
)
```

