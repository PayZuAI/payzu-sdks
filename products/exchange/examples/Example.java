import br.com.payzu.exchange.ApiClient;
import br.com.payzu.exchange.api.BuysApi;
import br.com.payzu.exchange.model.BuyQuote;
import br.com.payzu.exchange.model.BuyQuoteRequest;

public class Example {
  public static void main(String[] args) throws Exception {
    ApiClient client = new ApiClient();
    client.updateBaseUri("https://api.exchange.sandbox.payzu.dev");
    client.setRequestInterceptor(
        request -> request.header("Authorization", "Bearer " + System.getenv("PAYZU_TOKEN")));

    BuyQuote quote = new BuysApi(client).createBuyQuote(new BuyQuoteRequest().brlAmount("100000"));
    System.out.println(quote.getQuoteId() + " " + quote.getUsdtAmount() + " " + quote.getExpiresAt());
  }
}
