<?php

require 'vendor/autoload.php';

use PayZu\Gateway\Api\InvoicesApi;
use PayZu\Gateway\Configuration;
use PayZu\Gateway\Model\CreateInvoiceRequest;
use PayZu\Gateway\Model\CreateInvoiceRequestCustomer;
use PayZu\Gateway\Model\CreateInvoiceRequestItem;

$configuration = Configuration::getDefaultConfiguration()
    ->setHost('https://api.gateway.sandbox.payzu.dev')
    ->setAccessToken(getenv('PAYZU_TOKEN'));

$invoice = (new InvoicesApi(config: $configuration))->createMerchantInvoice(
    idempotency_key: 'pedido-1234',
    create_invoice_request: new CreateInvoiceRequest([
        'description' => 'Pedido 1234',
        'items' => [new CreateInvoiceRequestItem(['name' => 'Camiseta', 'quantity' => 1, 'unit_price' => 9990])],
        'payment_methods' => ['pix', 'credit_card'],
        'customer' => new CreateInvoiceRequestCustomer([
            'name' => 'Maria Silva',
            'email' => 'maria@example.com',
            'document' => '52998224725',
        ]),
    ]),
);

echo $invoice->getId(), ' ', $invoice->getUrl(), PHP_EOL;
