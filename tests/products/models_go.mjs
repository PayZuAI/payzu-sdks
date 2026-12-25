// O Go não acha um tipo pelo nome, então o teste é escrito com a lista de modelos.
export const writeGoTest = (packageName, models) => `package ${packageName}

import (
	"encoding/json"
	"os"
	"testing"
)

type result struct {
	Value json.RawMessage \`json:"value,omitempty"\`
	Error string          \`json:"error,omitempty"\`
}

func convert[T any](sample json.RawMessage) result {
	var value T
	if err := json.Unmarshal(sample, &value); err != nil {
		return result{Error: err.Error()}
	}
	written, err := json.Marshal(value)
	if err != nil {
		return result{Error: err.Error()}
	}
	return result{Value: written}
}

func TestModels(t *testing.T) {
	converters := map[string]func(json.RawMessage) result{
${models.map((model) => `\t\t"${model}": convert[${model}],`).join('\n')}
	}
	content, err := os.ReadFile(os.Getenv("SAMPLES"))
	if err != nil {
		t.Fatal(err)
	}
	var samples map[string]map[string]json.RawMessage
	if err := json.Unmarshal(content, &samples); err != nil {
		t.Fatal(err)
	}
	output := map[string]map[string]result{}
	for model, cases := range samples {
		output[model] = map[string]result{}
		for name, sample := range cases {
			output[model][name] = converters[model](sample)
		}
	}
	written, err := json.Marshal(output)
	if err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(os.Getenv("RESULTS"), written, 0o600); err != nil {
		t.Fatal(err)
	}
}
`;
