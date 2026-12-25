require 'payzu-exchange'

PayZuExchange.configure do |config|
  config.host = 'api.exchange.sandbox.payzu.dev'
  config.server_index = nil
  config.access_token = ENV.fetch('PAYZU_TOKEN')
end

quote = PayZuExchange::BuysApi.new.create_buy_quote(PayZuExchange::BuyQuoteRequest.new(brl_amount: '100000'))

puts "#{quote.quote_id} #{quote.usdt_amount} #{quote.expires_at}"
