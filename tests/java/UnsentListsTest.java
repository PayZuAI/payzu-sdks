import br.com.payzu.pix.ApiClient;
import br.com.payzu.pix.model.WebhookUpdateRequest;
import java.util.List;

/** A lista que o cliente não informou não pode ir como []: a API a leria como "apague todos". */
public class UnsentListsTest {
  public static void main(String[] args) throws Exception {
    expect("{\"active\":true}", new WebhookUpdateRequest().active(true));
    expect("{\"events\":[]}", new WebhookUpdateRequest().events(List.of()));
  }

  private static void expect(String expected, Object request) throws Exception {
    String sent = new ApiClient().getObjectMapper().writeValueAsString(request);
    if (!sent.equals(expected)) throw new AssertionError("esperava " + expected + " e foi " + sent);
  }
}
