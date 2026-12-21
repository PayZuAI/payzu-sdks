package debug_test

import (
	"bytes"
	"context"
	"errors"
	"io"
	"log"
	"net/http"
	"net/http/httptest"
	"regexp"
	"strconv"
	"testing"

	pix "github.com/PayZuAI/payzu-sdks/go/v4"
)

func TestWithdrawalDebug(t *testing.T) {
	var output bytes.Buffer
	defer log.SetOutput(log.Writer())
	defer log.SetFlags(log.Flags())
	log.SetOutput(&output)
	log.SetFlags(0)

	for _, tc := range []struct {
		name   string
		debug  bool
		status int
	}{
		{"ok", true, 200},
		{"rejected", true, 400},
		{"cancelled", true, 0},
		{"disabled", false, 200},
	} {
		t.Run(tc.name, func(t *testing.T) {
			output.Reset()
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				body, err := io.ReadAll(r.Body)
				if err != nil || !bytes.Contains(body, []byte("pix-marker")) || r.Header.Get("Authorization") != "Bearer token-marker" {
					t.Error("missing withdrawal fields")
				}
				w.Header().Set("Content-Type", "application/json")
				w.Header().Set("X-Test", "header-marker")
				w.WriteHeader(tc.status)
				if tc.status == 200 {
					io.WriteString(w, `{"id":"response-marker"}`)
				} else {
					io.WriteString(w, `{"status":"error","error":"Bad Request","errorCode":"PZC210","statusCode":400,"message":"body-marker","requestId":"request-marker"}`)
				}
			}))
			defer server.Close()

			cfg := pix.NewConfiguration()
			cfg.Servers[0].URL = server.URL + "/path-marker"
			cfg.Debug = tc.debug
			ctx := context.WithValue(context.Background(), pix.ContextAccessToken, "token-marker")
			if tc.status == 0 {
				cancelled, cancel := context.WithCancel(ctx)
				cancel()
				ctx = cancelled
			}

			client := pix.NewAPIClient(cfg)
			withdrawal := pix.NewPostWithdrawRequest(1, "pix-marker", "evp")
			result, response, err := client.WithdrawalsAPI.PostWithdraw(ctx).PostWithdrawRequest(*withdrawal).Execute()
			status := strconv.Itoa(tc.status)
			if response != nil {
				defer response.Body.Close()
			}
			switch tc.status {
			case 200:
				if err != nil || result == nil || result.GetId() != "response-marker" {
					t.Fatal("changed successful response")
				}
			case 400:
				var apiErr *pix.GenericOpenAPIError
				if !errors.As(err, &apiErr) {
					t.Fatal("missing API error")
				}
				model, ok := apiErr.Model().(pix.ApiError)
				if !ok || model.ErrorCode != "PZC210" {
					t.Fatal("changed API error")
				}
			case 0:
				status = "unknown"
				if !errors.Is(err, context.Canceled) {
					t.Fatal("changed transport error")
				}
			}

			t.Logf("debug bytes: %d", output.Len())
			if !tc.debug {
				if output.Len() != 0 {
					t.Error("debug disabled")
				}
			} else if !regexp.MustCompile(`^operation=WithdrawalsAPIService\.PostWithdraw status=` + status + ` durationMs=[0-9]+\n$`).Match(output.Bytes()) {
				t.Error("expected one sanitized HTTP summary")
			}
		})
	}
}
