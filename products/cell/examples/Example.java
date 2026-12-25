import br.com.payzucell.ApiClient;
import br.com.payzucell.api.PlansApi;

public class Example {
  public static void main(String[] args) throws Exception {
    ApiClient client = new ApiClient();
    client.updateBaseUri("https://api.payzucell.com.br");
    client.setRequestInterceptor(
        request -> request.header("Authorization", "Bearer " + System.getenv("PAYZUCELL_TOKEN")));

    var plans = new PlansApi(client).listPlans();
    plans.getItems().forEach(plan -> System.out.println(plan.getId() + " " + plan.getName() + " " + plan.getPrice()));
  }
}
