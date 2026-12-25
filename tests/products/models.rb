# Lê e escreve cada amostra com os modelos do SDK. Uso: models.rb <amostras> <resultado> <gem> <módulo>
require 'json'

samples, results, gem_name, module_name = ARGV
require gem_name
SDK = Object.const_get(module_name)
CLIENT = SDK::ApiClient.new

def convert(model, sample)
  value = SDK.const_get(model).build_from_hash(JSON.parse(JSON.generate(sample), symbolize_names: true))
  { value: JSON.parse(CLIENT.object_to_http_body(value)) }
rescue StandardError => e
  { error: "#{e.class}: #{e.message}" }
end

models = JSON.parse(File.read(samples))
output = models.to_h { |model, cases| [model, cases.to_h { |name, sample| [name, convert(model, sample)] }] }
File.write(results, JSON.generate(output))
