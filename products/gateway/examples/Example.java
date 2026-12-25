import br.com.payzu.gateway.ApiClient;
import br.com.payzu.gateway.api.InvoicesApi;
import br.com.payzu.gateway.model.CreateInvoiceRequest;
import br.com.payzu.gateway.model.CreateInvoiceRequestCustomer;
import br.com.payzu.gateway.model.CreateInvoiceRequestItem;
import br.com.payzu.gateway.model.Invoice;
import java.util.List;

public class Example {
  public static void main(String[] args) throws Exception {
    ApiClient client = new ApiClient();
    client.updateBaseUri("https://api.gateway.sandbox.payzu.dev");
    client.setRequestInterceptor(
        request -> request.header("Authorization", "Bearer " + System.getenv("PAYZU_TOKEN")));

    var request = new CreateInvoiceRequest()
        .description("Pedido 1234")
        .items(List.of(new CreateInvoiceRequestItem().name("Camiseta").quantity(1L).unitPrice(9990L)))
        .paymentMethods(List.of(
            CreateInvoiceRequest.PaymentMethodsEnum.PIX, CreateInvoiceRequest.PaymentMethodsEnum.CREDIT_CARD))
        .customer(new CreateInvoiceRequestCustomer()
            .name("Maria Silva")
            .email("maria@example.com")
            .document("52998224725"));

    Invoice invoice = new InvoicesApi(client).createMerchantInvoice("pedido-1234", request);
    System.out.println(invoice.getId() + " " + invoice.getUrl());
  }
}
