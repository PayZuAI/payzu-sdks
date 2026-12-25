# PayZuPix::WithdrawBatchFinishedEventSummary

## Properties

| Name | Type | Description | Notes |
| ---- | ---- | ----------- | ----- |
| **processed** | [**WithdrawBatchFinishedEventSummaryPROCESSED**](WithdrawBatchFinishedEventSummaryPROCESSED.md) |  | [optional] |
| **refused** | [**WithdrawBatchFinishedEventSummaryREFUSED**](WithdrawBatchFinishedEventSummaryREFUSED.md) |  | [optional] |

## Example

```ruby
require 'payzu-pix'

instance = PayZuPix::WithdrawBatchFinishedEventSummary.new(
  processed: null,
  refused: null
)
```

