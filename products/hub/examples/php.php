<?php

require 'vendor/autoload.php';

use PayZu\Hub\Api\ChargesApi;
use PayZu\Hub\Configuration;
use PayZu\Hub\Model\CreatePayment;
use PayZu\Hub\Model\CreatePaymentCustomer;

$configuration = Configuration::getDefaultConfiguration()
    ->setHost('https://api.hub.payzu.com.br/api/v1')
    ->setAccessToken(getenv('PAYZU_TOKEN'));

$payment = (new ChargesApi(config: $configuration))->postPayment(
    idempotency_key: 'pedido-1234',
    create_payment: new CreatePayment([
        'amount' => 1500,
        'method' => 'PIX',
        'external_ref' => 'pedido-1234',
        'customer' => new CreatePaymentCustomer(['name' => 'Maria Silva', 'document' => '52998224725']),
    ]),
);

echo $payment->getId(), ' ', $payment->getPix()->getQrCodeText(), PHP_EOL;
