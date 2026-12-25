<?php

require 'vendor/autoload.php';

use PayzuCell\Api\PlansApi;
use PayzuCell\Configuration;

$configuration = Configuration::getDefaultConfiguration()
    ->setHost('https://api.payzucell.com.br')
    ->setAccessToken(getenv('PAYZUCELL_TOKEN'));

$plans = (new PlansApi(config: $configuration))->listPlans();

foreach ($plans->getItems() as $plan) {
    echo $plan->getId(), ' ', $plan->getName(), ' ', $plan->getPrice(), PHP_EOL;
}
