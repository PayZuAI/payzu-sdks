require 'payzucell'

PayzuCell.configure do |config|
  config.host = 'api.payzucell.com.br'
  config.server_index = nil
  config.access_token = ENV.fetch('PAYZUCELL_TOKEN')
end

plans = PayzuCell::PlansApi.new.list_plans

plans.items.each { |plan| puts "#{plan.id} #{plan.name} #{plan.price}" }
