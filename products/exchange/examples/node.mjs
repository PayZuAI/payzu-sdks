import { Configuration, BuysApi } from '@payzu/exchange';

const configuration = new Configuration({
  basePath: 'https://api.exchange.sandbox.payzu.dev',
  accessToken: process.env.PAYZU_TOKEN,
});

const quote = await new BuysApi(configuration).createBuyQuote({
  buyQuoteRequest: { brlAmount: '100000' },
});

console.log(quote.quoteId, quote.usdtAmount, quote.expiresAt);
