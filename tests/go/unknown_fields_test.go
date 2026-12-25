package unknown_fields_test

import (
	"encoding/json"
	"testing"

	pix "github.com/PayZuAI/payzu-sdks/go/v4"
)

func TestUnknownFieldIsIgnored(t *testing.T) {
	var refusal pix.WithdrawBatchItemRefusedEventRefusal
	body := `{"errorCode":"PZS208","message":"Saldo insuficiente para este saque.","newField":null}`

	if err := json.Unmarshal([]byte(body), &refusal); err != nil {
		t.Fatal(err)
	}
	if refusal.ErrorCode != "PZS208" {
		t.Fatalf("errorCode = %q", refusal.ErrorCode)
	}
}
