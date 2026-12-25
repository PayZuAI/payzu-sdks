require 'payzu-hub'

PayZuHub.configure do |config|
  config.host = 'api.hub.payzu.com.br'
  config.base_path = '/api/v1'
  config.server_index = nil
  config.access_token = ENV.fetch('PAYZU_TOKEN')
end

payment = PayZuHub::ChargesApi.new.post_payment(
  PayZuHub::CreatePayment.new(
    amount: 1500,
    method: 'PIX',
    external_ref: 'pedido-1234',
    customer: PayZuHub::CreatePaymentCustomer.new(name: 'Maria Silva', document: '52998224725')
  ),
  idempotency_key: 'pedido-1234'
)

puts "#{payment.id} #{payment.pix.qr_code_text}"
