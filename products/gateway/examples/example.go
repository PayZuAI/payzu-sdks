package main

import (
	"context"
	"fmt"
	"log"
	"os"

	payzugateway "github.com/payzu/payzu-gateway-go"
)

func main() {
	configuration := payzugateway.NewConfiguration()
	configuration.Servers = payzugateway.ServerConfigurations{{URL: "https://api.gateway.sandbox.payzu.dev"}}
	client := payzugateway.NewAPIClient(configuration)
	ctx := context.WithValue(context.Background(), payzugateway.ContextAccessToken, os.Getenv("PAYZU_TOKEN"))

	request := payzugateway.CreateInvoiceRequest{
		Description: "Pedido 1234",
		Items: []payzugateway.CreateInvoiceRequestItem{{
			Name:      payzugateway.PtrString("Camiseta"),
			Quantity:  payzugateway.PtrInt64(1),
			UnitPrice: payzugateway.PtrInt64(9990),
		}},
		PaymentMethods: []string{"pix", "credit_card"},
		Customer: &payzugateway.CreateInvoiceRequestCustomer{
			Name:     "Maria Silva",
			Email:    "maria@example.com",
			Document: "52998224725",
		},
	}

	invoice, _, err := client.InvoicesAPI.CreateMerchantInvoice(ctx).
		IdempotencyKey("pedido-1234").
		CreateInvoiceRequest(request).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println(invoice.Id, invoice.Url)
}
