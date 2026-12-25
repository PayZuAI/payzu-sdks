package main

import (
	"context"
	"fmt"
	"log"
	"os"

	payzuhub "github.com/payzu/payzu-hub-go"
)

func main() {
	configuration := payzuhub.NewConfiguration()
	configuration.Servers = payzuhub.ServerConfigurations{{URL: "https://api.hub.payzu.com.br/api/v1"}}
	client := payzuhub.NewAPIClient(configuration)
	ctx := context.WithValue(context.Background(), payzuhub.ContextAccessToken, os.Getenv("PAYZU_TOKEN"))

	request := payzuhub.NewCreatePayment(1500, "PIX", *payzuhub.NewCreatePaymentCustomer("Maria Silva", "52998224725"))
	request.SetExternalRef("pedido-1234")

	payment, _, err := client.ChargesAPI.PostPayment(ctx).
		IdempotencyKey("pedido-1234").
		CreatePayment(*request).
		Execute()
	if err != nil {
		log.Fatal(err)
	}
	pix := payment.GetPix()
	fmt.Println(payment.Id, pix.GetQrCodeText())
}
