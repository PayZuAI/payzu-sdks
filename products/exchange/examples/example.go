package main

import (
	"context"
	"fmt"
	"log"
	"os"

	payzuexchange "github.com/payzu/payzu-exchange-go"
)

func main() {
	configuration := payzuexchange.NewConfiguration()
	configuration.Servers = payzuexchange.ServerConfigurations{{URL: "https://api.exchange.sandbox.payzu.dev"}}
	client := payzuexchange.NewAPIClient(configuration)
	ctx := context.WithValue(context.Background(), payzuexchange.ContextAccessToken, os.Getenv("PAYZU_TOKEN"))

	quote, _, err := client.BuysAPI.CreateBuyQuote(ctx).
		BuyQuoteRequest(payzuexchange.BuyQuoteRequest{BrlAmount: "100000"}).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(quote.QuoteId, quote.UsdtAmount, quote.ExpiresAt)
}
