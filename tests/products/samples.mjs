// Cria, para cada modelo do contrato, uma resposta completa, uma com o que pode vir vazio, uma só com o
// obrigatório e uma com o que a API ainda não tem hoje: um campo a mais e um valor novo.
export const CASES = ['full', 'nulls', 'minimal', 'extra'];

const TEXT = 'Texto ção "x" & 1';
const LARGE = 9876543210123;
const FORMATS = { 'date-time': '2026-12-01T03:00:00.123Z', date: '2026-12-01' };
const withoutNull = (list) => list.filter((item) => item !== 'null' && item !== null && item?.type !== 'null');

export const createSamples = (contract) => {
  const { schemas } = contract.components;
  const resolve = (schema) => (schema.$ref ? resolve(schemas[schema.$ref.split('/').pop()]) : schema);

  const createObject = ({ properties, required = [], additionalProperties }, mode) => {
    if (!properties) return additionalProperties?.type ? { key: create(additionalProperties, mode) } : { free: TEXT, list: [1, 'a', { b: true }] };
    const names = Object.keys(properties).filter((name) => mode !== 'minimal' || required.includes(name));
    const known = Object.fromEntries(names.map((name) => [name, create(properties[name], mode)]));
    return mode === 'extra' ? { ...known, a_new_field: { a: [1] } } : known;
  };

  const create = (reference, mode) => {
    const schema = resolve(reference);
    const options = schema.anyOf ?? schema.oneOf;
    if (options) {
      const [first] = withoutNull(options);
      return mode === 'nulls' && withoutNull(options).length < options.length ? null : create(first, mode);
    }
    const types = [schema.type ?? (schema.properties && 'object')].flat();
    if (mode === 'nulls' && types.includes('null')) return null;
    const [type] = withoutNull(types);
    if ('const' in schema) return schema.const;
    if (schema.enum) return mode === 'extra' && type === 'string' ? 'a_new_value' : withoutNull(schema.enum).at(-1);
    switch (type) {
      case 'object':
        return createObject(schema, mode);
      case 'array':
        return [create(schema.items, mode), create(schema.items, mode)];
      case 'integer':
        return LARGE;
      case 'number':
        return 12345678.91;
      case 'boolean':
        return false;
      case 'string':
        return FORMATS[schema.format] ?? TEXT;
      default:
        return { free: [1, 'a'] };
    }
  };

  const models = Object.entries(schemas).filter(([, schema]) => schema.type !== 'array');
  return Object.fromEntries(models.map(([name, schema]) => [name, Object.fromEntries(CASES.map((mode) => [mode, create(schema, mode)]))]));
};
