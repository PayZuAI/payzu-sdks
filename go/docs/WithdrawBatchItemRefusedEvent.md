# WithdrawBatchItemRefusedEvent

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | Identificador do item na PayZu. | 
**BatchId** | **string** | Identificador do lote. É o &#x60;id&#x60; do aviso &#x60;WITHDRAW_BATCH_FINISHED&#x60;. | 
**Position** | **int32** | Posição do item no lote. | 
**ClientReference** | **string** | Referência do item. | 
**Amount** | **float32** | Valor do item, em reais. | 
**PixKey** | **string** | Chave Pix de destino. | 
**PixType** | **string** | Tipo da chave: &#x60;cpf&#x60;, &#x60;cnpj&#x60;, &#x60;email&#x60;, &#x60;phone&#x60; ou &#x60;evp&#x60; (chave aleatória). | 
**Description** | **NullableString** | Descrição informada no item. | 
**VirtualAccount** | **NullableString** | A subconta virtual informada no item. | 
**Status** | **string** | &#x60;REFUSED&#x60;: o item foi recusado e não virou saque. | 
**Refusal** | [**WithdrawBatchItemRefusedEventRefusal**](WithdrawBatchItemRefusedEventRefusal.md) |  | 
**CreatedAt** | **time.Time** | Data da criação do item, em ISO 8601. | 
**QueuedAt** | **NullableTime** | Data da entrada na fila de processamento. | 
**RefusedAt** | **time.Time** | Data da recusa. | 
**UpdatedAt** | **time.Time** | Data da última atualização do item. | 

## Methods

### NewWithdrawBatchItemRefusedEvent

`func NewWithdrawBatchItemRefusedEvent(id string, batchId string, position int32, clientReference string, amount float32, pixKey string, pixType string, description NullableString, virtualAccount NullableString, status string, refusal WithdrawBatchItemRefusedEventRefusal, createdAt time.Time, queuedAt NullableTime, refusedAt time.Time, updatedAt time.Time, ) *WithdrawBatchItemRefusedEvent`

NewWithdrawBatchItemRefusedEvent instantiates a new WithdrawBatchItemRefusedEvent object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewWithdrawBatchItemRefusedEventWithDefaults

`func NewWithdrawBatchItemRefusedEventWithDefaults() *WithdrawBatchItemRefusedEvent`

NewWithdrawBatchItemRefusedEventWithDefaults instantiates a new WithdrawBatchItemRefusedEvent object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *WithdrawBatchItemRefusedEvent) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *WithdrawBatchItemRefusedEvent) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *WithdrawBatchItemRefusedEvent) SetId(v string)`

SetId sets Id field to given value.


### GetBatchId

`func (o *WithdrawBatchItemRefusedEvent) GetBatchId() string`

GetBatchId returns the BatchId field if non-nil, zero value otherwise.

### GetBatchIdOk

`func (o *WithdrawBatchItemRefusedEvent) GetBatchIdOk() (*string, bool)`

GetBatchIdOk returns a tuple with the BatchId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBatchId

`func (o *WithdrawBatchItemRefusedEvent) SetBatchId(v string)`

SetBatchId sets BatchId field to given value.


### GetPosition

`func (o *WithdrawBatchItemRefusedEvent) GetPosition() int32`

GetPosition returns the Position field if non-nil, zero value otherwise.

### GetPositionOk

`func (o *WithdrawBatchItemRefusedEvent) GetPositionOk() (*int32, bool)`

GetPositionOk returns a tuple with the Position field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPosition

`func (o *WithdrawBatchItemRefusedEvent) SetPosition(v int32)`

SetPosition sets Position field to given value.


### GetClientReference

`func (o *WithdrawBatchItemRefusedEvent) GetClientReference() string`

GetClientReference returns the ClientReference field if non-nil, zero value otherwise.

### GetClientReferenceOk

`func (o *WithdrawBatchItemRefusedEvent) GetClientReferenceOk() (*string, bool)`

GetClientReferenceOk returns a tuple with the ClientReference field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetClientReference

`func (o *WithdrawBatchItemRefusedEvent) SetClientReference(v string)`

SetClientReference sets ClientReference field to given value.


### GetAmount

`func (o *WithdrawBatchItemRefusedEvent) GetAmount() float32`

GetAmount returns the Amount field if non-nil, zero value otherwise.

### GetAmountOk

`func (o *WithdrawBatchItemRefusedEvent) GetAmountOk() (*float32, bool)`

GetAmountOk returns a tuple with the Amount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAmount

`func (o *WithdrawBatchItemRefusedEvent) SetAmount(v float32)`

SetAmount sets Amount field to given value.


### GetPixKey

`func (o *WithdrawBatchItemRefusedEvent) GetPixKey() string`

GetPixKey returns the PixKey field if non-nil, zero value otherwise.

### GetPixKeyOk

`func (o *WithdrawBatchItemRefusedEvent) GetPixKeyOk() (*string, bool)`

GetPixKeyOk returns a tuple with the PixKey field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPixKey

`func (o *WithdrawBatchItemRefusedEvent) SetPixKey(v string)`

SetPixKey sets PixKey field to given value.


### GetPixType

`func (o *WithdrawBatchItemRefusedEvent) GetPixType() string`

GetPixType returns the PixType field if non-nil, zero value otherwise.

### GetPixTypeOk

`func (o *WithdrawBatchItemRefusedEvent) GetPixTypeOk() (*string, bool)`

GetPixTypeOk returns a tuple with the PixType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPixType

`func (o *WithdrawBatchItemRefusedEvent) SetPixType(v string)`

SetPixType sets PixType field to given value.


### GetDescription

`func (o *WithdrawBatchItemRefusedEvent) GetDescription() string`

GetDescription returns the Description field if non-nil, zero value otherwise.

### GetDescriptionOk

`func (o *WithdrawBatchItemRefusedEvent) GetDescriptionOk() (*string, bool)`

GetDescriptionOk returns a tuple with the Description field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDescription

`func (o *WithdrawBatchItemRefusedEvent) SetDescription(v string)`

SetDescription sets Description field to given value.


### SetDescriptionNil

`func (o *WithdrawBatchItemRefusedEvent) SetDescriptionNil(b bool)`

 SetDescriptionNil sets the value for Description to be an explicit nil

### UnsetDescription
`func (o *WithdrawBatchItemRefusedEvent) UnsetDescription()`

UnsetDescription ensures that no value is present for Description, not even an explicit nil
### GetVirtualAccount

`func (o *WithdrawBatchItemRefusedEvent) GetVirtualAccount() string`

GetVirtualAccount returns the VirtualAccount field if non-nil, zero value otherwise.

### GetVirtualAccountOk

`func (o *WithdrawBatchItemRefusedEvent) GetVirtualAccountOk() (*string, bool)`

GetVirtualAccountOk returns a tuple with the VirtualAccount field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetVirtualAccount

`func (o *WithdrawBatchItemRefusedEvent) SetVirtualAccount(v string)`

SetVirtualAccount sets VirtualAccount field to given value.


### SetVirtualAccountNil

`func (o *WithdrawBatchItemRefusedEvent) SetVirtualAccountNil(b bool)`

 SetVirtualAccountNil sets the value for VirtualAccount to be an explicit nil

### UnsetVirtualAccount
`func (o *WithdrawBatchItemRefusedEvent) UnsetVirtualAccount()`

UnsetVirtualAccount ensures that no value is present for VirtualAccount, not even an explicit nil
### GetStatus

`func (o *WithdrawBatchItemRefusedEvent) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *WithdrawBatchItemRefusedEvent) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *WithdrawBatchItemRefusedEvent) SetStatus(v string)`

SetStatus sets Status field to given value.


### GetRefusal

`func (o *WithdrawBatchItemRefusedEvent) GetRefusal() WithdrawBatchItemRefusedEventRefusal`

GetRefusal returns the Refusal field if non-nil, zero value otherwise.

### GetRefusalOk

`func (o *WithdrawBatchItemRefusedEvent) GetRefusalOk() (*WithdrawBatchItemRefusedEventRefusal, bool)`

GetRefusalOk returns a tuple with the Refusal field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRefusal

`func (o *WithdrawBatchItemRefusedEvent) SetRefusal(v WithdrawBatchItemRefusedEventRefusal)`

SetRefusal sets Refusal field to given value.


### GetCreatedAt

`func (o *WithdrawBatchItemRefusedEvent) GetCreatedAt() time.Time`

GetCreatedAt returns the CreatedAt field if non-nil, zero value otherwise.

### GetCreatedAtOk

`func (o *WithdrawBatchItemRefusedEvent) GetCreatedAtOk() (*time.Time, bool)`

GetCreatedAtOk returns a tuple with the CreatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreatedAt

`func (o *WithdrawBatchItemRefusedEvent) SetCreatedAt(v time.Time)`

SetCreatedAt sets CreatedAt field to given value.


### GetQueuedAt

`func (o *WithdrawBatchItemRefusedEvent) GetQueuedAt() time.Time`

GetQueuedAt returns the QueuedAt field if non-nil, zero value otherwise.

### GetQueuedAtOk

`func (o *WithdrawBatchItemRefusedEvent) GetQueuedAtOk() (*time.Time, bool)`

GetQueuedAtOk returns a tuple with the QueuedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetQueuedAt

`func (o *WithdrawBatchItemRefusedEvent) SetQueuedAt(v time.Time)`

SetQueuedAt sets QueuedAt field to given value.


### SetQueuedAtNil

`func (o *WithdrawBatchItemRefusedEvent) SetQueuedAtNil(b bool)`

 SetQueuedAtNil sets the value for QueuedAt to be an explicit nil

### UnsetQueuedAt
`func (o *WithdrawBatchItemRefusedEvent) UnsetQueuedAt()`

UnsetQueuedAt ensures that no value is present for QueuedAt, not even an explicit nil
### GetRefusedAt

`func (o *WithdrawBatchItemRefusedEvent) GetRefusedAt() time.Time`

GetRefusedAt returns the RefusedAt field if non-nil, zero value otherwise.

### GetRefusedAtOk

`func (o *WithdrawBatchItemRefusedEvent) GetRefusedAtOk() (*time.Time, bool)`

GetRefusedAtOk returns a tuple with the RefusedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRefusedAt

`func (o *WithdrawBatchItemRefusedEvent) SetRefusedAt(v time.Time)`

SetRefusedAt sets RefusedAt field to given value.


### GetUpdatedAt

`func (o *WithdrawBatchItemRefusedEvent) GetUpdatedAt() time.Time`

GetUpdatedAt returns the UpdatedAt field if non-nil, zero value otherwise.

### GetUpdatedAtOk

`func (o *WithdrawBatchItemRefusedEvent) GetUpdatedAtOk() (*time.Time, bool)`

GetUpdatedAtOk returns a tuple with the UpdatedAt field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetUpdatedAt

`func (o *WithdrawBatchItemRefusedEvent) SetUpdatedAt(v time.Time)`

SetUpdatedAt sets UpdatedAt field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


