package amount_test

import (
	"encoding/json"
	"testing"

	pix "github.com/PayZuAI/payzu-sdks/go/v4"
)

func TestLargeAmountKeepsItsCents(t *testing.T) {
	for _, amount := range []string{"150000.01", "1234567.89", "4999999.99"} {
		var request pix.PostWithdrawRequest
		body := `{"amount":` + amount + `,"pixKey":"qa@example.com","pixType":"email"}`

		if err := json.Unmarshal([]byte(body), &request); err != nil {
			t.Fatal(err)
		}
		sent, err := json.Marshal(request)
		if err != nil {
			t.Fatal(err)
		}
		if string(sent) != body {
			t.Errorf("sent %s, want %s", sent, body)
		}
	}
}
