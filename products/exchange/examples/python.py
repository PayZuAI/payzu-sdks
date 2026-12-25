import os

import payzu_exchange

configuration = payzu_exchange.Configuration(
    host="https://api.exchange.sandbox.payzu.dev",
    access_token=os.environ["PAYZU_TOKEN"],
)

with payzu_exchange.ApiClient(configuration) as client:
    quote = payzu_exchange.BuysApi(client).create_buy_quote(payzu_exchange.BuyQuoteRequest(brlAmount="100000"))
    print(quote.quote_id, quote.usdt_amount, quote.expires_at)
