// Prepara o contrato público para o gerador, sem mudar o que a API aceita ou devolve.
const METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isNull = (schema) => schema.type === 'null';
const pascal = (text) => text.replace(/(?:^|[^A-Za-z0-9]+)([A-Za-z0-9])/g, (_, letter) => letter.toUpperCase());

const valuesOf = (schema) => schema.enum ?? ('const' in schema ? [schema.const] : null);

// O mesmo campo em duas versões: aceita o que cada uma aceita. Só é lista de valores quando as duas são.
const joinVersions = (known, schema) => {
  const versions = [known, schema];
  if (versions.some((version) => !version.type || version.properties)) return schema;
  const types = [...new Set(versions.flatMap((version) => version.type))];
  const type = types.length > 1 ? types : types[0];
  const free = versions.findLast((version) => !valuesOf(version));
  return free ? { ...free, type } : { type, enum: [...new Set(versions.flatMap(valuesOf))] };
};

const mergeObjects = (options) => {
  const properties = {};
  for (const [name, schema] of options.flatMap((option) => Object.entries(option.properties ?? {}))) {
    properties[name] = properties[name] ? joinVersions(properties[name], schema) : schema;
  }
  const required = Object.keys(properties).filter((name) => options.every((option) => option.required?.includes(name)));
  return { type: 'object', properties, ...(required.length > 0 && { required }) };
};

// O gerador se perde em alternativas. Aqui cada uma vira um tipo só, o mais estreito que aceita todas.
const mergeOptions = (options) => {
  if (options.every((option) => option.type === 'string')) {
    const values = options.every((option) => option.enum) ? options.flatMap((option) => option.enum) : null;
    return { type: 'string', ...(values && { enum: [...new Set(values)] }) };
  }
  if (options.every((option) => option.type === 'object' && option.properties)) return mergeObjects(options);
  return {};
};

const simplifyAlternatives = (schema) => {
  for (const keyword of ['anyOf', 'oneOf']) {
    if (!Array.isArray(schema[keyword])) continue;
    const options = schema[keyword].filter((option) => !isNull(option));
    const onlyRules = options.every((option) => Object.keys(option).every((key) => key === 'required' || key === 'not'));
    if (onlyRules) delete schema[keyword];
    else if (options.length > 1) {
      const nullable = options.length < schema[keyword].length;
      delete schema[keyword];
      const merged = mergeOptions(options);
      Object.assign(schema, nullable && merged.type ? { anyOf: [merged, { type: 'null' }] } : merged);
    }
  }
};

// Quem valida é a API. No SDK, uma regra dessas recusaria a resposta inteira no dia em que a API mudasse,
// e um valor padrão seria enviado sem o cliente ter pedido.
const VALIDATION = ['default', 'pattern', 'minLength', 'maxLength', 'minItems', 'maxItems', 'uniqueItems', 'minProperties', 'maxProperties', 'propertyNames'];
const FORMATS = ['date', 'date-time', 'binary'];

const dropValidation = (schema) => {
  for (const rule of VALIDATION) delete schema[rule];
  if (schema.format && !FORMATS.includes(schema.format)) delete schema.format;
  // Sem isto, Java e Go leem o número em 32 bits e recusam um valor maior.
  if ([schema.type].flat().includes('integer')) schema.format = 'int64';
  for (const limit of ['minimum', 'maximum', 'exclusiveMinimum', 'exclusiveMaximum', 'multipleOf']) delete schema[limit];
};

// O modelo que soma outros vira um só, com os campos de todos: na herança, o gerador perde o que pode vir vazio.
const joinParts = (schema, schemas) => {
  if (!schema.allOf) return;
  const parts = schema.allOf.map((part) => (part.$ref ? structuredClone(schemas[part.$ref.split('/').pop()]) : part));
  delete schema.allOf;
  for (const part of parts) {
    joinParts(part, schemas);
    if (!part.properties) continue;
    schema.properties = { ...schema.properties, ...part.properties };
    schema.required = [...new Set([...(schema.required ?? []), ...(part.required ?? [])])];
  }
};

const simplify = (node, schemas) => {
  if (Array.isArray(node)) return node.forEach((item) => simplify(item, schemas));
  if (!isObject(node)) return;
  const shared = node.$ref && schemas[node.$ref.split('/').pop()];
  // Lista de valores compartilhada: o PHP recusa a resposta quando a API acrescenta um valor.
  if (shared?.enum) {
    delete node.$ref;
    Object.assign(node, structuredClone(shared), node);
  }
  joinParts(node, schemas);
  for (const [key, value] of Object.entries(node)) {
    // Em `properties`, a chave é o nome de um campo da API, que pode se chamar "default" ou "example".
    if (key === 'properties') Object.values(value).forEach((field) => simplify(field, schemas));
    else if (key !== 'example' && key !== 'examples') simplify(value, schemas);
  }
  simplifyAlternatives(node);
  if ('type' in node) dropValidation(node);
  if (!isObject(node.properties)) return;
  for (const rule of ['if', 'then', 'else', 'dependentRequired', 'additionalProperties']) delete node[rule];
  // O gerador do Python recusa campo que é sempre nulo. Ele não traz informação, então fica fora dos SDKs.
  const alwaysNull = Object.keys(node.properties).filter((name) => isNull(node.properties[name]));
  for (const name of alwaysNull) delete node.properties[name];
  if (node.required) node.required = node.required.filter((name) => !alwaysNull.includes(name));
  if (Array.isArray(node.type) && node.type.includes('null')) {
    const { description, ...schema } = node;
    for (const key of Object.keys(schema)) delete node[key];
    node.anyOf = [{ ...schema, type: 'object' }, { type: 'null' }];
  }
};

const renameSchemas = (spec, rename) => {
  const names = Object.keys(spec.components.schemas);
  const renamed = Object.fromEntries(names.map((name) => [name, rename(name)]));
  const repeated = names.find((name, index) => names.findIndex((other) => renamed[other] === renamed[name]) !== index);
  if (repeated) throw new Error(`Dois modelos ficariam com o nome ${renamed[repeated]}.`);
  const text = JSON.stringify(spec).replace(/#\/components\/schemas\/([\w.-]+)/g, (_, name) => `#/components/schemas/${renamed[name]}`);
  const next = JSON.parse(text);
  next.components.schemas = Object.fromEntries(names.map((name) => [renamed[name], next.components.schemas[name]]));
  return next;
};

// Cada grupo vira uma classe. O nome sai do primeiro trecho do caminho quando o contrato não traz grupo.
const nameOperations = (spec, groups, renamed) => {
  for (const [path, operations] of Object.entries(spec.paths)) {
    for (const method of METHODS.filter((name) => name in operations)) {
      const group = operations[method].tags?.[0] ?? path.replace(/^\/v\d+/, '').split('/')[1];
      operations[method].tags = [groups[group] ?? pascal(group)];
      operations[method].operationId = renamed[operations[method].operationId] ?? operations[method].operationId;
    }
  }
  delete spec.tags;
};

// Com dois formatos de corpo, o gerador declara um e envia o outro.
const preferJson = (spec) => {
  for (const { requestBody } of Object.values(spec.paths).flatMap(Object.values)) {
    const json = requestBody?.content?.['application/json'];
    if (json) requestBody.content = { 'application/json': json };
  }
};

// Os avisos de um produto têm o mesmo envelope: um modelo só, com todos os dados possíveis.
const mergeDeep = (schemas) => {
  if (!schemas.every((schema) => schema.type === 'object' && schema.properties)) return mergeOptions(schemas);
  const merged = mergeObjects(schemas);
  for (const name of Object.keys(merged.properties)) {
    const versions = schemas.flatMap((schema) => schema.properties[name] ?? []);
    if (versions.every((version) => version.type === 'object' && version.properties)) merged.properties[name] = mergeDeep(versions);
  }
  return merged;
};

const singular = (word) => word.replace(/ies$/, 'y').replace(/(ss|x|ch)es$/, '$1').replace(/([^s])s$/, '$1');
const bodyOf = (content) => content?.['application/json']?.schema;

// Dá nome a cada objeto que o contrato descreve solto. Estruturas iguais dividem o mesmo modelo.
const nameInlineModels = (spec, models) => {
  const { schemas } = spec.components;
  const shape = (schema) => {
    if (Array.isArray(schema)) return schema.map(shape);
    if (!isObject(schema)) return schema;
    if (schema.$ref) return shape(schemas[schema.$ref.split('/').pop()]);
    const keys = Object.keys(schema).filter((key) => !['description', 'title', 'example', 'examples'].includes(key));
    return Object.fromEntries(
      keys.sort().map((key) => [
        key,
        key === 'properties'
          ? Object.fromEntries(Object.keys(schema.properties).sort().map((name) => [name, shape(schema.properties[name])]))
          : shape(schema[key]),
      ]),
    );
  };
  const known = new Map(Object.entries(schemas).map(([name, schema]) => [JSON.stringify(shape(schema)), name]));
  const queue = Object.entries(schemas);

  // Troca o objeto solto pela referência do modelo e devolve a referência.
  const adopt = (holder, key, longName) => {
    const name = models[longName] ?? longName;
    const schema = holder[key];
    if (schema?.type === 'array') return adopt(schema, 'items', name);
    const option = schema?.anyOf?.findIndex((item) => !isNull(item));
    if (option >= 0) return adopt(schema.anyOf, option, name);
    if (schema?.type !== 'object') return;
    if (!schema.properties) {
      if (isObject(schema.additionalProperties)) adopt(schema, 'additionalProperties', `${name}Value`);
      return;
    }
    const structure = JSON.stringify(shape(schema));
    if (!known.has(structure)) {
      if (schemas[name]) throw new Error(`Dois modelos diferentes ficariam com o nome ${name}.`);
      known.set(structure, name);
      schemas[name] = schema;
      queue.push([name, schema]);
    }
    holder[key] = { $ref: `#/components/schemas/${known.get(structure)}`, ...(schema.description && { description: schema.description }) };
  };

  const operations = Object.values(spec.paths).flatMap((path) => METHODS.flatMap((method) => path[method] ?? []));
  for (const { operationId, responses } of operations) {
    for (const [status, { content }] of Object.entries(responses)) {
      const name = status.startsWith('2') ? `${pascal(operationId)}Response` : 'ErrorResponse';
      if (bodyOf(content)) adopt(content['application/json'], 'schema', name);
    }
  }
  for (const { operationId, requestBody } of operations) {
    if (bodyOf(requestBody?.content)) adopt(requestBody.content['application/json'], 'schema', `${pascal(operationId)}Request`);
  }
  for (const [event, { post }] of Object.entries(spec.webhooks ?? {})) {
    adopt(post.requestBody.content['application/json'], 'schema', `${pascal(event.toLowerCase())}Webhook`);
  }
  for (const [parent, schema] of queue) {
    const parts = [schema, ...(schema.allOf ?? [])].filter((part) => part.properties);
    for (const [field, value] of parts.flatMap((part) => Object.entries(part.properties))) {
      const isList = value.type === 'array' || value.anyOf?.some((option) => option.type === 'array');
      const page = parent.match(/^(.+?)(?:Page|List)$/)?.[1];
      const item = page && isList && ['items', 'data'].includes(field) ? (schemas[page] ? `${parent}Item` : page) : null;
      const holder = parts.find((part) => part.properties[field] === value).properties;
      adopt(holder, field, item ?? parent + pascal(isList ? singular(field) : field));
    }
    if (schema.type === 'array') adopt(schema, 'items', singular(parent));
  }
};

const keepUsedModels = (spec) => {
  const used = new Set();
  const visit = (node) => {
    for (const [, name] of JSON.stringify(node).matchAll(/#\/components\/schemas\/([\w.-]+)/g)) {
      if (used.has(name)) continue;
      used.add(name);
      visit(spec.components.schemas[name]);
    }
  };
  visit([spec.paths, spec.webhooks ?? {}]);
  spec.components.schemas = Object.fromEntries(Object.entries(spec.components.schemas).filter(([name]) => used.has(name)));
};

const requestName = (name) => name.replace(/BodySchema$/, 'Request').replace(/(?:Response)?Schema$/, '');

export const prepareContract = (contract, { groups = {}, operations = {}, models = {}, webhookModel }) => {
  let spec = structuredClone(contract);
  spec.components.schemas ??= {};
  simplify(spec, spec.components.schemas);
  nameOperations(spec, groups, operations);
  preferJson(spec);
  spec = renameSchemas(spec, (name) => models[requestName(name)] ?? requestName(name));
  if (webhookModel) {
    const bodies = Object.values(spec.webhooks).map(({ post }) => bodyOf(post.requestBody.content));
    const content = { 'application/json': { schema: { $ref: `#/components/schemas/${webhookModel}` } } };
    spec.components.schemas[webhookModel] = mergeDeep(bodies);
    spec.webhooks = { [webhookModel]: { post: { requestBody: { content }, responses: {} } } };
  }
  nameInlineModels(spec, models);
  keepUsedModels(spec);
  return spec;
};
