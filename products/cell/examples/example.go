package main

import (
	"context"
	"fmt"
	"log"
	"os"

	payzucell "github.com/payzu/payzucell-go"
)

func main() {
	configuration := payzucell.NewConfiguration()
	configuration.Servers = payzucell.ServerConfigurations{{URL: "https://api.payzucell.com.br"}}
	client := payzucell.NewAPIClient(configuration)
	ctx := context.WithValue(context.Background(), payzucell.ContextAccessToken, os.Getenv("PAYZUCELL_TOKEN"))

	plans, _, err := client.PlansAPI.ListPlans(ctx).Execute()
	if err != nil {
		log.Fatal(err)
	}
	for _, plan := range plans.Items {
		fmt.Println(plan.GetId(), plan.GetName(), plan.GetPrice())
	}
}
