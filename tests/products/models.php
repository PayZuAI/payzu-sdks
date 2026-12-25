<?php

// Lê e escreve cada amostra com os modelos do SDK. Uso: models.php <amostras> <resultado> <autoload> <namespace>
[, $samples, $results, $autoload, $namespace] = $argv;
require $autoload;

set_error_handler(function (int $level, string $message): never {
    throw new ErrorException($message);
});
$serializer = "$namespace\\ObjectSerializer";

$convert = function (string $model, object $sample) use ($serializer, $namespace): array {
    try {
        return ['value' => $serializer::sanitizeForSerialization($serializer::deserialize($sample, "$namespace\\Model\\$model"))];
    } catch (Throwable $error) {
        return ['error' => $error->getMessage()];
    }
};

$output = [];
foreach (json_decode(file_get_contents($samples), flags: JSON_THROW_ON_ERROR) as $model => $cases) {
    foreach ($cases as $name => $sample) {
        $output[$model][$name] = $convert($model, $sample);
    }
}
file_put_contents($results, json_encode($output, JSON_PRESERVE_ZERO_FRACTION | JSON_THROW_ON_ERROR));
