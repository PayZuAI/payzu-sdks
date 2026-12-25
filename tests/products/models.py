"""Lê e escreve cada amostra com os modelos do SDK. Uso: models.py <amostras> <resultado> <pacote>"""

import importlib
import json
import sys

samples, results, package = sys.argv[1:]
sdk = importlib.import_module(package)
client = sdk.ApiClient()


def convert(model, sample):
    try:
        value = getattr(sdk, model).from_dict(sample)
        return {"value": json.loads(json.dumps(client.sanitize_for_serialization(value)))}
    except Exception as error:
        return {"error": f"{type(error).__name__}: {error}"}


with open(samples, encoding="utf-8") as file:
    models = json.load(file)
output = {model: {name: convert(model, sample) for name, sample in cases.items()} for model, cases in models.items()}
with open(results, "w", encoding="utf-8") as file:
    json.dump(output, file)
