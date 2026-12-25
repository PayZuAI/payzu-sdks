require 'payzu-gateway'

PayZuGateway.configure do |config|
  config.host = 'api.gateway.sandbox.payzu.dev'
  config.server_index = nil
  config.access_token = ENV.fetch('PAYZU_TOKEN')
end

invoice = PayZuGateway::InvoicesApi.new.create_merchant_invoice(
  'pedido-1234',
  PayZuGateway::CreateInvoiceRequest.new(
    description: 'Pedido 1234',
    items: [PayZuGateway::CreateInvoiceRequestItem.new(name: 'Camiseta', quantity: 1, unit_price: 9990)],
    payment_methods: %w[pix credit_card],
    customer: PayZuGateway::CreateInvoiceRequestCustomer.new(
      name: 'Maria Silva', email: 'maria@example.com', document: '52998224725'
    )
  )
)

puts "#{invoice.id} #{invoice.url}"
