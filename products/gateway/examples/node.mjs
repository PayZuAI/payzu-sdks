import { Configuration, InvoicesApi } from '@payzu/gateway';

const configuration = new Configuration({
  basePath: 'https://api.gateway.sandbox.payzu.dev',
  accessToken: process.env.PAYZU_TOKEN,
});

const invoice = await new InvoicesApi(configuration).createMerchantInvoice({
  idempotencyKey: 'pedido-1234',
  createInvoiceRequest: {
    description: 'Pedido 1234',
    items: [{ name: 'Camiseta', quantity: 1, unitPrice: 9990 }],
    paymentMethods: ['pix', 'credit_card'],
    customer: { name: 'Maria Silva', email: 'maria@example.com', document: '52998224725' },
  },
});

console.log(invoice.id, invoice.url);
