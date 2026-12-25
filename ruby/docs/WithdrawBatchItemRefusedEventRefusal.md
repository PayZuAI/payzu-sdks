# PayZuPix::WithdrawBatchItemRefusedEventRefusal

## Properties

| Name | Type | Description | Notes |
| ---- | ---- | ----------- | ----- |
| **error_code** | **String** | Código do erro. Consulte o catálogo de erros. |  |
| **message** | **String** | Texto do erro. |  |

## Example

```ruby
require 'payzu-pix'

instance = PayZuPix::WithdrawBatchItemRefusedEventRefusal.new(
  error_code: null,
  message: null
)
```

