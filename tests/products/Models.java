import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.nio.file.Files;
import java.nio.file.Path;

/** Lê e escreve cada amostra com os modelos do SDK. Uso: Models.java amostras resultado pacote */
public class Models {
  private static final ObjectMapper JSON = new ObjectMapper();

  public static void main(String[] args) throws Exception {
    Class<?> client = Class.forName(args[2] + ".ApiClient");
    ObjectMapper sdk = (ObjectMapper) client.getMethod("getObjectMapper").invoke(client.getConstructor().newInstance());
    JsonNode samples = JSON.readTree(Files.readString(Path.of(args[0])));
    ObjectNode output = JSON.createObjectNode();
    for (var model : samples.properties()) {
      ObjectNode cases = output.putObject(model.getKey());
      for (var sample : model.getValue().properties()) {
        cases.set(sample.getKey(), convert(sdk, args[2] + ".model." + model.getKey(), sample.getValue()));
      }
    }
    Files.writeString(Path.of(args[1]), JSON.writeValueAsString(output));
  }

  private static JsonNode convert(ObjectMapper sdk, String model, JsonNode sample) {
    try {
      Object value = sdk.readValue(JSON.writeValueAsString(sample), Class.forName(model));
      return JSON.createObjectNode().set("value", JSON.readTree(sdk.writeValueAsString(value)));
    } catch (Exception | LinkageError error) {
      return JSON.createObjectNode().put("error", error.toString());
    }
  }
}
