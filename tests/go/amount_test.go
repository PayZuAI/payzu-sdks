package amount_test

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"net/url"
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

func TestBatchNoticeKeepsItsCents(t *testing.T) {
	body := `{
		"id": "batch", "clientReference": "batch", "status": "FINISHED", "itemCount": 4,
		"amount": 150000.01,
		"summary": {"PROCESSED": {"count": 4, "amount": 150000.01}},
		"createdAt": "2026-12-25T14:31:44.095Z", "queuedAt": "2026-12-25T14:31:44.095Z",
		"pendingAt": "2026-12-25T14:31:44.095Z", "finishedAt": "2026-12-25T14:31:44.095Z",
		"updatedAt": "2026-12-25T14:31:44.095Z"
	}`
	var notice pix.WithdrawBatchFinishedEvent

	if err := json.Unmarshal([]byte(body), &notice); err != nil {
		t.Fatal(err)
	}
	if got := float64(notice.Amount); got != 150000.01 {
		t.Errorf("amount = %v", got)
	}
	if got := float64(notice.Summary.Processed.Amount); got != 150000.01 {
		t.Errorf("summary amount = %v", got)
	}
}

func TestAmountFilterKeepsItsCents(t *testing.T) {
	var query url.Values
	server := httptest.NewServer(http.HandlerFunc(func(_ http.ResponseWriter, r *http.Request) {
		query = r.URL.Query()
	}))
	defer server.Close()

	config := pix.NewConfiguration()
	config.Servers = pix.ServerConfigurations{{URL: server.URL}}
	client := pix.NewAPIClient(config)

	for amount, want := range map[float64]string{
		0.01: "0.01", 150000.01: "150000.01", 1000000: "1000000", 4999999.99: "4999999.99",
	} {
		_, _, _ = client.ReportsAPI.GetUserTransactions(context.Background()).Amount(amount).Execute()
		if got := query.Get("amount"); got != want {
			t.Errorf("amount = %s, want %s", got, want)
		}
	}
}
