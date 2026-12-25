import { Configuration, ChargesApi } from '@payzu/hub';

const configuration = new Configuration({
  basePath: 'https://api.hub.payzu.com.br/api/v1',
  accessToken: process.env.PAYZU_TOKEN,
});

const payment = await new ChargesApi(configuration).postPayment({
  idempotencyKey: 'pedido-1234',
  createPayment: {
    amount: 1500,
    method: 'PIX',
    externalRef: 'pedido-1234',
    customer: { name: 'Maria Silva', document: '52998224725' },
  },
});

console.log(payment.id, payment.pix?.qrCodeText);
