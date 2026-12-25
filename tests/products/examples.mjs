// Junta, por modelo, os exemplos que o contrato publicado traz. Mostram o que a API manda de verdade,
// e por isso pegam o que a preparação do contrato tiver mudado.
const contentOf = (holder) => holder?.content?.['application/json'];
const modelOf = (content) => content?.schema?.$ref?.split('/').pop();
const examplesOf = (content) => [content?.example, ...Object.values(content?.examples ?? {}).map(({ value }) => value)].filter((value) => value?.constructor === Object);

const operationsOf = (contract) =>
  Object.values(contract.paths).flatMap((operations) => Object.values(operations)).filter((operation) => operation.responses);

export const publishedExamples = (published, prepared, webhookModel) => {
  const found = {};
  const collect = (from, to, name) => {
    for (const [index, value] of examplesOf(from).entries()) (found[modelOf(to)] ??= {})[`${name} ${index + 1}`] = value;
  };
  const originals = operationsOf(published);
  for (const [index, operation] of operationsOf(prepared).entries()) {
    const original = originals[index];
    collect(contentOf(original.requestBody), contentOf(operation.requestBody), `${original.operationId} pedido`);
    for (const [status, response] of Object.entries(operation.responses)) {
      collect(contentOf(original.responses[status]), contentOf(response), `${original.operationId} ${status}`);
    }
  }
  for (const [event, { post }] of Object.entries(published.webhooks ?? {})) {
    const webhook = prepared.webhooks[event] ?? prepared.webhooks[webhookModel];
    collect(contentOf(post.requestBody), contentOf(webhook.post.requestBody), `aviso ${event}`);
  }
  return found;
};
