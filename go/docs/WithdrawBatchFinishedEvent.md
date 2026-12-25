# WithdrawBatchFinishedEvent

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | Identificador do lote na PayZu. | 
**ClientReference** | **string** | Referência do lote. | 
**Amount** | **float32** | Valor total do lote, em reais. | 
**Status** | **string** | &#x60;FINISHED&#x60;: todos os itens foram processados ou recusados. | 
**ItemCount** | **int32** | Quantidade de itens do lote. | 
**Summary** | [**WithdrawBatchFinishedEventSummary**](WithdrawBatchFinishedEventSummary.md) |  | 
**CreatedAt** | **time.Time** | Data da criação do lote, em ISO 8601. | 
**QueuedAt** | **NullableTime** | Data da entrada na fila de processamento. | 
**PendingAt** | **NullableTime** | Data do início do processamento. | 
**FinishedAt** | **NullableTime** | Data do fim do processamento. | 
**UpdatedAt** | **time.Time** | Data da última atualização do lote ou de um item dele. | 

## Methods

### NewWithdrawBatchFinishedEvent

`func NewWithdrawBatchFinishedEvent(id string, clientReference string, amount float32, status string, itemCount int32, summary WithdrawBatchFinishedEventSummary, createdAt time.Time, queuedAt NullableTime, pendingAt NullableTime, finishedAt NullableTime, updatedAt time.Time, ) *WithdrawBatchFinishedEvent`

NewWithdrawBatchFinishedEvent instantiates a new WithdrawBatchFinishedEvent object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewWithdrawBatchFinishedEventWithDefaults

`func NewWithdrawBatchFinishedEventWithDefaults() *WithdrawBatchFinishedEvent`

NewWithdrawBatchFinishedEventWithDefaults instantiates a new WithdrawBatchFinishedEvent object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *WithdrawBatchFinishedEvent) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *WithdrawBatchFinishedEvent) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *WithdrawBatchFinishedEvent) SetId(v string)`

SetId sets Id field to given value.


### GetClientReference

`func (o *WithdrawBatchFinishedEvent) GetClientReference() string`

GetClientReference returns the ClientReference field if non-nil, zero value otherwise.

### GetClientReferenceOk

`func (o *WithdrawBatchFinishedEvent) GetClientReferenceOk() (*string, bool)`

GetClientReferenceOk returns a tuple with the ClientReference field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetClientReference

`func (o *WithdrawBatchFinishedEvent) SetClientReference(v string)`

SetClientReference sets ClientReference field to given value.


### GetAmount

`func (o *WithdrawBatchFinishedEvent) GetAmount() float32`

GetAmount returns the Amount field if non-nil, zero value otherwise.

### GetAmountOk

`func (o *WithdrawBatchFinishedEvent) GetAmountOk() (*float32, bool)`

GetAmountOk returns a tuple with the Amount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAmount

`func (o *WithdrawBatchFinishedEvent) SetAmount(v float32)`

SetAmount sets Amount field to given value.


### GetStatus

`func (o *WithdrawBatchFinishedEvent) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *WithdrawBatchFinishedEvent) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *WithdrawBatchFinishedEvent) SetStatus(v string)`

SetStatus sets Status field to given value.


### GetItemCount

`func (o *WithdrawBatchFinishedEvent) GetItemCount() int32`

GetItemCount returns the ItemCount field if non-nil, zero value otherwise.

### GetItemCountOk

`func (o *WithdrawBatchFinishedEvent) GetItemCountOk() (*int32, bool)`

GetItemCountOk returns a tuple with the ItemCount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetItemCount

`func (o *WithdrawBatchFinishedEvent) SetItemCount(v int32)`

SetItemCount sets ItemCount field to given value.


### GetSummary

`func (o *WithdrawBatchFinishedEvent) GetSummary() WithdrawBatchFinishedEventSummary`

GetSummary returns the Summary field if non-nil, zero value otherwise.

### GetSummaryOk

`func (o *WithdrawBatchFinishedEvent) GetSummaryOk() (*WithdrawBatchFinishedEventSummary, bool)`

GetSummaryOk returns a tuple with the Summary field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetSummary

`func (o *WithdrawBatchFinishedEvent) SetSummary(v WithdrawBatchFinishedEventSummary)`

SetSummary sets Summary field to given value.


### GetCreatedAt

`func (o *WithdrawBatchFinishedEvent) GetCreatedAt() time.Time`

GetCreatedAt returns the CreatedAt field if non-nil, zero value otherwise.

### GetCreatedAtOk

`func (o *WithdrawBatchFinishedEvent) GetCreatedAtOk() (*time.Time, bool)`

GetCreatedAtOk returns a tuple with the CreatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreatedAt

`func (o *WithdrawBatchFinishedEvent) SetCreatedAt(v time.Time)`

SetCreatedAt sets CreatedAt field to given value.


### GetQueuedAt

`func (o *WithdrawBatchFinishedEvent) GetQueuedAt() time.Time`

GetQueuedAt returns the QueuedAt field if non-nil, zero value otherwise.

### GetQueuedAtOk

`func (o *WithdrawBatchFinishedEvent) GetQueuedAtOk() (*time.Time, bool)`

GetQueuedAtOk returns a tuple with the QueuedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetQueuedAt

`func (o *WithdrawBatchFinishedEvent) SetQueuedAt(v time.Time)`

SetQueuedAt sets QueuedAt field to given value.


### SetQueuedAtNil

`func (o *WithdrawBatchFinishedEvent) SetQueuedAtNil(b bool)`

 SetQueuedAtNil sets the value for QueuedAt to be an explicit nil

### UnsetQueuedAt
`func (o *WithdrawBatchFinishedEvent) UnsetQueuedAt()`

UnsetQueuedAt ensures that no value is present for QueuedAt, not even an explicit nil
### GetPendingAt

`func (o *WithdrawBatchFinishedEvent) GetPendingAt() time.Time`

GetPendingAt returns the PendingAt field if non-nil, zero value otherwise.

### GetPendingAtOk

`func (o *WithdrawBatchFinishedEvent) GetPendingAtOk() (*time.Time, bool)`

GetPendingAtOk returns a tuple with the PendingAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPendingAt

`func (o *WithdrawBatchFinishedEvent) SetPendingAt(v time.Time)`

SetPendingAt sets PendingAt field to given value.


### SetPendingAtNil

`func (o *WithdrawBatchFinishedEvent) SetPendingAtNil(b bool)`

 SetPendingAtNil sets the value for PendingAt to be an explicit nil

### UnsetPendingAt
`func (o *WithdrawBatchFinishedEvent) UnsetPendingAt()`

UnsetPendingAt ensures that no value is present for PendingAt, not even an explicit nil
### GetFinishedAt

`func (o *WithdrawBatchFinishedEvent) GetFinishedAt() time.Time`

GetFinishedAt returns the FinishedAt field if non-nil, zero value otherwise.

### GetFinishedAtOk

`func (o *WithdrawBatchFinishedEvent) GetFinishedAtOk() (*time.Time, bool)`

GetFinishedAtOk returns a tuple with the FinishedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetFinishedAt

`func (o *WithdrawBatchFinishedEvent) SetFinishedAt(v time.Time)`

SetFinishedAt sets FinishedAt field to given value.


### SetFinishedAtNil

`func (o *WithdrawBatchFinishedEvent) SetFinishedAtNil(b bool)`

 SetFinishedAtNil sets the value for FinishedAt to be an explicit nil

### UnsetFinishedAt
`func (o *WithdrawBatchFinishedEvent) UnsetFinishedAt()`

UnsetFinishedAt ensures that no value is present for FinishedAt, not even an explicit nil
### GetUpdatedAt

`func (o *WithdrawBatchFinishedEvent) GetUpdatedAt() time.Time`

GetUpdatedAt returns the UpdatedAt field if non-nil, zero value otherwise.

### GetUpdatedAtOk

`func (o *WithdrawBatchFinishedEvent) GetUpdatedAtOk() (*time.Time, bool)`

GetUpdatedAtOk returns a tuple with the UpdatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUpdatedAt

`func (o *WithdrawBatchFinishedEvent) SetUpdatedAt(v time.Time)`

SetUpdatedAt sets UpdatedAt field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


