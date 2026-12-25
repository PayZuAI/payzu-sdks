import br.com.payzu.hub.ApiClient;
import br.com.payzu.hub.api.ChargesApi;
import br.com.payzu.hub.model.CreatePayment;
import br.com.payzu.hub.model.CreatePaymentCustomer;
import br.com.payzu.hub.model.Payment;

public class Example {
  public static void main(String[] args) throws Exception {
    ApiClient client = new ApiClient();
    client.updateBaseUri("https://api.hub.payzu.com.br/api/v1");
    client.setRequestInterceptor(
        request -> request.header("Authorization", "Bearer " + System.getenv("PAYZU_TOKEN")));

    var request = new CreatePayment()
        .amount(1500L)
        .method(CreatePayment.MethodEnum.PIX)
        .externalRef("pedido-1234")
        .customer(new CreatePaymentCustomer().name("Maria Silva").document("52998224725"));

    Payment payment = new ChargesApi(client).postPayment(request, "pedido-1234");
    System.out.println(payment.getId() + " " + payment.getPix().getQrCodeText());
  }
}
