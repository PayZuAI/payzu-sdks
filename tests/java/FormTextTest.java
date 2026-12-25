import br.com.payzu.pix.ApiClient;
import br.com.payzu.pix.api.InfractionsApi;
import com.sun.net.httpserver.HttpServer;
import java.io.File;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;

/** O texto da defesa chega com acento e símbolo, com arquivo e sem arquivo. */
public class FormTextTest {
  public static void main(String[] args) throws Exception {
    AtomicReference<String> body = new AtomicReference<>("");
    HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
    server.createContext("/", exchange -> {
      body.set(new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8));
      byte[] answer = "{}".getBytes(StandardCharsets.UTF_8);
      exchange.getResponseHeaders().add("Content-Type", "application/json");
      exchange.sendResponseHeaders(200, answer.length);
      exchange.getResponseBody().write(answer);
      exchange.close();
    });
    server.start();
    ApiClient client = new ApiClient();
    client.updateBaseUri("http://127.0.0.1:" + server.getAddress().getPort());
    String text = "Recibo “assinado” de R$ 10, não € 10";
    File file = File.createTempFile("recibo", ".pdf");
    try {
      for (List<File> files : Arrays.asList(null, List.of(file))) {
        new InfractionsApi(client).postInfractionsDefense("infraction", text, files);
        if (!body.get().contains(text)) throw new AssertionError(body.get());
      }
    } finally {
      server.stop(0);
      file.delete();
    }
  }
}
