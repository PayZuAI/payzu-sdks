# GetUser200ResponseServiceFee

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**CashInMinimum** | Pointer to **float64** | Piso da tarifa de entrada, em reais. | [optional] 
**CashInFixed** | Pointer to **float64** | Parcela fixa da tarifa de entrada, em reais. | [optional] 
**CashInPercent** | Pointer to **float64** | Percentual da tarifa de entrada. | [optional] 
**CashOutMinimum** | Pointer to **float64** | Piso da tarifa de saque, em reais. | [optional] 
**CashOutFixed** | Pointer to **float64** | Parcela fixa da tarifa de saque, em reais. | [optional] 
**CashOutPercent** | Pointer to **float64** | Percentual da tarifa de saque. | [optional] 
**InternalTransferOutMinimum** | Pointer to **float64** | Piso da tarifa do pagador na transferência interna, em reais. | [optional] 
**InternalTransferOutFixed** | Pointer to **float64** | Parcela fixa da tarifa do pagador na transferência interna, em reais. | [optional] 
**InternalTransferOutPercent** | Pointer to **float64** | Percentual da tarifa do pagador na transferência interna. | [optional] 
**InternalTransferInMinimum** | Pointer to **float64** | Piso da tarifa do recebedor na transferência interna, em reais. | [optional] 
**InternalTransferInFixed** | Pointer to **float64** | Parcela fixa da tarifa do recebedor na transferência interna, em reais. | [optional] 
**InternalTransferInPercent** | Pointer to **float64** | Percentual da tarifa do recebedor na transferência interna. | [optional] 

## Methods

### NewGetUser200ResponseServiceFee

`func NewGetUser200ResponseServiceFee() *GetUser200ResponseServiceFee`

NewGetUser200ResponseServiceFee instantiates a new GetUser200ResponseServiceFee object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewGetUser200ResponseServiceFeeWithDefaults

`func NewGetUser200ResponseServiceFeeWithDefaults() *GetUser200ResponseServiceFee`

NewGetUser200ResponseServiceFeeWithDefaults instantiates a new GetUser200ResponseServiceFee object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetCashInMinimum

`func (o *GetUser200ResponseServiceFee) GetCashInMinimum() float64`

GetCashInMinimum returns the CashInMinimum field if non-nil, zero value otherwise.

### GetCashInMinimumOk

`func (o *GetUser200ResponseServiceFee) GetCashInMinimumOk() (*float64, bool)`

GetCashInMinimumOk returns a tuple with the CashInMinimum field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCashInMinimum

`func (o *GetUser200ResponseServiceFee) SetCashInMinimum(v float64)`

SetCashInMinimum sets CashInMinimum field to given value.

### HasCashInMinimum

`func (o *GetUser200ResponseServiceFee) HasCashInMinimum() bool`

HasCashInMinimum returns a boolean if a field has been set.

### GetCashInFixed

`func (o *GetUser200ResponseServiceFee) GetCashInFixed() float64`

GetCashInFixed returns the CashInFixed field if non-nil, zero value otherwise.

### GetCashInFixedOk

`func (o *GetUser200ResponseServiceFee) GetCashInFixedOk() (*float64, bool)`

GetCashInFixedOk returns a tuple with the CashInFixed field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCashInFixed

`func (o *GetUser200ResponseServiceFee) SetCashInFixed(v float64)`

SetCashInFixed sets CashInFixed field to given value.

### HasCashInFixed

`func (o *GetUser200ResponseServiceFee) HasCashInFixed() bool`

HasCashInFixed returns a boolean if a field has been set.

### GetCashInPercent

`func (o *GetUser200ResponseServiceFee) GetCashInPercent() float64`

GetCashInPercent returns the CashInPercent field if non-nil, zero value otherwise.

### GetCashInPercentOk

`func (o *GetUser200ResponseServiceFee) GetCashInPercentOk() (*float64, bool)`

GetCashInPercentOk returns a tuple with the CashInPercent field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCashInPercent

`func (o *GetUser200ResponseServiceFee) SetCashInPercent(v float64)`

SetCashInPercent sets CashInPercent field to given value.

### HasCashInPercent

`func (o *GetUser200ResponseServiceFee) HasCashInPercent() bool`

HasCashInPercent returns a boolean if a field has been set.

### GetCashOutMinimum

`func (o *GetUser200ResponseServiceFee) GetCashOutMinimum() float64`

GetCashOutMinimum returns the CashOutMinimum field if non-nil, zero value otherwise.

### GetCashOutMinimumOk

`func (o *GetUser200ResponseServiceFee) GetCashOutMinimumOk() (*float64, bool)`

GetCashOutMinimumOk returns a tuple with the CashOutMinimum field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCashOutMinimum

`func (o *GetUser200ResponseServiceFee) SetCashOutMinimum(v float64)`

SetCashOutMinimum sets CashOutMinimum field to given value.

### HasCashOutMinimum

`func (o *GetUser200ResponseServiceFee) HasCashOutMinimum() bool`

HasCashOutMinimum returns a boolean if a field has been set.

### GetCashOutFixed

`func (o *GetUser200ResponseServiceFee) GetCashOutFixed() float64`

GetCashOutFixed returns the CashOutFixed field if non-nil, zero value otherwise.

### GetCashOutFixedOk

`func (o *GetUser200ResponseServiceFee) GetCashOutFixedOk() (*float64, bool)`

GetCashOutFixedOk returns a tuple with the CashOutFixed field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCashOutFixed

`func (o *GetUser200ResponseServiceFee) SetCashOutFixed(v float64)`

SetCashOutFixed sets CashOutFixed field to given value.

### HasCashOutFixed

`func (o *GetUser200ResponseServiceFee) HasCashOutFixed() bool`

HasCashOutFixed returns a boolean if a field has been set.

### GetCashOutPercent

`func (o *GetUser200ResponseServiceFee) GetCashOutPercent() float64`

GetCashOutPercent returns the CashOutPercent field if non-nil, zero value otherwise.

### GetCashOutPercentOk

`func (o *GetUser200ResponseServiceFee) GetCashOutPercentOk() (*float64, bool)`

GetCashOutPercentOk returns a tuple with the CashOutPercent field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCashOutPercent

`func (o *GetUser200ResponseServiceFee) SetCashOutPercent(v float64)`

SetCashOutPercent sets CashOutPercent field to given value.

### HasCashOutPercent

`func (o *GetUser200ResponseServiceFee) HasCashOutPercent() bool`

HasCashOutPercent returns a boolean if a field has been set.

### GetInternalTransferOutMinimum

`func (o *GetUser200ResponseServiceFee) GetInternalTransferOutMinimum() float64`

GetInternalTransferOutMinimum returns the InternalTransferOutMinimum field if non-nil, zero value otherwise.

### GetInternalTransferOutMinimumOk

`func (o *GetUser200ResponseServiceFee) GetInternalTransferOutMinimumOk() (*float64, bool)`

GetInternalTransferOutMinimumOk returns a tuple with the InternalTransferOutMinimum field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInternalTransferOutMinimum

`func (o *GetUser200ResponseServiceFee) SetInternalTransferOutMinimum(v float64)`

SetInternalTransferOutMinimum sets InternalTransferOutMinimum field to given value.

### HasInternalTransferOutMinimum

`func (o *GetUser200ResponseServiceFee) HasInternalTransferOutMinimum() bool`

HasInternalTransferOutMinimum returns a boolean if a field has been set.

### GetInternalTransferOutFixed

`func (o *GetUser200ResponseServiceFee) GetInternalTransferOutFixed() float64`

GetInternalTransferOutFixed returns the InternalTransferOutFixed field if non-nil, zero value otherwise.

### GetInternalTransferOutFixedOk

`func (o *GetUser200ResponseServiceFee) GetInternalTransferOutFixedOk() (*float64, bool)`

GetInternalTransferOutFixedOk returns a tuple with the InternalTransferOutFixed field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInternalTransferOutFixed

`func (o *GetUser200ResponseServiceFee) SetInternalTransferOutFixed(v float64)`

SetInternalTransferOutFixed sets InternalTransferOutFixed field to given value.

### HasInternalTransferOutFixed

`func (o *GetUser200ResponseServiceFee) HasInternalTransferOutFixed() bool`

HasInternalTransferOutFixed returns a boolean if a field has been set.

### GetInternalTransferOutPercent

`func (o *GetUser200ResponseServiceFee) GetInternalTransferOutPercent() float64`

GetInternalTransferOutPercent returns the InternalTransferOutPercent field if non-nil, zero value otherwise.

### GetInternalTransferOutPercentOk

`func (o *GetUser200ResponseServiceFee) GetInternalTransferOutPercentOk() (*float64, bool)`

GetInternalTransferOutPercentOk returns a tuple with the InternalTransferOutPercent field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInternalTransferOutPercent

`func (o *GetUser200ResponseServiceFee) SetInternalTransferOutPercent(v float64)`

SetInternalTransferOutPercent sets InternalTransferOutPercent field to given value.

### HasInternalTransferOutPercent

`func (o *GetUser200ResponseServiceFee) HasInternalTransferOutPercent() bool`

HasInternalTransferOutPercent returns a boolean if a field has been set.

### GetInternalTransferInMinimum

`func (o *GetUser200ResponseServiceFee) GetInternalTransferInMinimum() float64`

GetInternalTransferInMinimum returns the InternalTransferInMinimum field if non-nil, zero value otherwise.

### GetInternalTransferInMinimumOk

`func (o *GetUser200ResponseServiceFee) GetInternalTransferInMinimumOk() (*float64, bool)`

GetInternalTransferInMinimumOk returns a tuple with the InternalTransferInMinimum field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInternalTransferInMinimum

`func (o *GetUser200ResponseServiceFee) SetInternalTransferInMinimum(v float64)`

SetInternalTransferInMinimum sets InternalTransferInMinimum field to given value.

### HasInternalTransferInMinimum

`func (o *GetUser200ResponseServiceFee) HasInternalTransferInMinimum() bool`

HasInternalTransferInMinimum returns a boolean if a field has been set.

### GetInternalTransferInFixed

`func (o *GetUser200ResponseServiceFee) GetInternalTransferInFixed() float64`

GetInternalTransferInFixed returns the InternalTransferInFixed field if non-nil, zero value otherwise.

### GetInternalTransferInFixedOk

`func (o *GetUser200ResponseServiceFee) GetInternalTransferInFixedOk() (*float64, bool)`

GetInternalTransferInFixedOk returns a tuple with the InternalTransferInFixed field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInternalTransferInFixed

`func (o *GetUser200ResponseServiceFee) SetInternalTransferInFixed(v float64)`

SetInternalTransferInFixed sets InternalTransferInFixed field to given value.

### HasInternalTransferInFixed

`func (o *GetUser200ResponseServiceFee) HasInternalTransferInFixed() bool`

HasInternalTransferInFixed returns a boolean if a field has been set.

### GetInternalTransferInPercent

`func (o *GetUser200ResponseServiceFee) GetInternalTransferInPercent() float64`

GetInternalTransferInPercent returns the InternalTransferInPercent field if non-nil, zero value otherwise.

### GetInternalTransferInPercentOk

`func (o *GetUser200ResponseServiceFee) GetInternalTransferInPercentOk() (*float64, bool)`

GetInternalTransferInPercentOk returns a tuple with the InternalTransferInPercent field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetInternalTransferInPercent

`func (o *GetUser200ResponseServiceFee) SetInternalTransferInPercent(v float64)`

SetInternalTransferInPercent sets InternalTransferInPercent field to given value.

### HasInternalTransferInPercent

`func (o *GetUser200ResponseServiceFee) HasInternalTransferInPercent() bool`

HasInternalTransferInPercent returns a boolean if a field has been set.


[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


