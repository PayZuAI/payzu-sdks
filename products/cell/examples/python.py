import os

import payzucell

configuration = payzucell.Configuration(
    host="https://api.payzucell.com.br",
    access_token=os.environ["PAYZUCELL_TOKEN"],
)

with payzucell.ApiClient(configuration) as client:
    plans = payzucell.PlansApi(client).list_plans()
    for plan in plans.items:
        print(plan.id, plan.name, plan.price)
