import os

import payzu_gateway

configuration = payzu_gateway.Configuration(
    host="https://api.gateway.sandbox.payzu.dev",
    access_token=os.environ["PAYZU_TOKEN"],
)

with payzu_gateway.ApiClient(configuration) as client:
    invoice = payzu_gateway.InvoicesApi(client).create_merchant_invoice(
        idempotency_key="pedido-1234",
        create_invoice_request=payzu_gateway.CreateInvoiceRequest(
            description="Pedido 1234",
            items=[payzu_gateway.CreateInvoiceRequestItem(name="Camiseta", quantity=1, unit_price=9990)],
            payment_methods=["pix", "credit_card"],
            customer=payzu_gateway.CreateInvoiceRequestCustomer(
                name="Maria Silva", email="maria@example.com", document="52998224725"
            ),
        ),
    )
    print(invoice.id, invoice.url)
