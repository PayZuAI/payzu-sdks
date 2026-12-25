import { Configuration, PlansApi } from 'payzucell';

const configuration = new Configuration({
  basePath: 'https://api.payzucell.com.br',
  accessToken: process.env.PAYZUCELL_TOKEN,
});

const plans = await new PlansApi(configuration).listPlans();

for (const plan of plans.items ?? []) console.log(plan.id, plan.name, plan.price);
