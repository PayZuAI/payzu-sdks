# PayZuPix::WithdrawBatchFinishedEventSummary

## Properties

| Name | Type | Description | Notes |
| ---- | ---- | ----------- | ----- |
| **processed** | [**WithdrawBatchFinishedEventSummaryProcessed**](WithdrawBatchFinishedEventSummaryProcessed.md) |  | [optional] |
| **refused** | [**WithdrawBatchFinishedEventSummaryRefused**](WithdrawBatchFinishedEventSummaryRefused.md) |  | [optional] |

## Example

```ruby
require 'payzu-pix'

instance = PayZuPix::WithdrawBatchFinishedEventSummary.new(
  processed: null,
  refused: null
)
```

