<?php

require 'vendor/autoload.php';

use PayZu\Exchange\Api\BuysApi;
use PayZu\Exchange\Configuration;
use PayZu\Exchange\Model\BuyQuoteRequest;

$configuration = Configuration::getDefaultConfiguration()
    ->setHost('https://api.exchange.sandbox.payzu.dev')
    ->setAccessToken(getenv('PAYZU_TOKEN'));

$quote = (new BuysApi(config: $configuration))->createBuyQuote(new BuyQuoteRequest(['brl_amount' => '100000']));

echo $quote->getQuoteId(), ' ', $quote->getUsdtAmount(), ' ', $quote->getExpiresAt()->format(DATE_ATOM), PHP_EOL;
