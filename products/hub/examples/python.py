import os

import payzu_hub

configuration = payzu_hub.Configuration(
    host="https://api.hub.payzu.com.br/api/v1",
    access_token=os.environ["PAYZU_TOKEN"],
)

with payzu_hub.ApiClient(configuration) as client:
    payment = payzu_hub.ChargesApi(client).post_payment(
        idempotency_key="pedido-1234",
        create_payment=payzu_hub.CreatePayment(
            amount=1500,
            method="PIX",
            externalRef="pedido-1234",
            customer=payzu_hub.CreatePaymentCustomer(name="Maria Silva", document="52998224725"),
        ),
    )
    print(payment.id, payment.pix.qr_code_text)
