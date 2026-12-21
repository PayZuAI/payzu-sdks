<?php

use GuzzleHttp\Client;
use GuzzleHttp\Exception\ConnectException;
use GuzzleHttp\Exception\RequestException;
use GuzzleHttp\Handler\MockHandler;
use GuzzleHttp\HandlerStack;
use GuzzleHttp\Psr7\Request;
use GuzzleHttp\Psr7\Response;
use PayZu\Pix\Api\AccountApi;
use PayZu\Pix\ApiException;
use PayZu\Pix\Configuration;
use PHPUnit\Framework\TestCase;

final class HttpDiagnosticsTest extends TestCase
{
    public function testDebugOnlyWritesSummariesAndPreservesHostStats(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'pix-test-');
        $config = (new Configuration())
            ->setHost('https://example.invalid/private-path')
            ->setAccessToken('test-marker')
            ->setDebug(true)
            ->setDebugFile($file);

        $mock = new MockHandler([
            new Response(200, ['Set-Cookie' => 'test-marker'], '{}'),
            new Response(401, ['X-Test' => 'test-marker'], '{"code":"UNAUTHORIZED"}'),
            new ConnectException('test-marker', new Request('GET', '/private-path')),
            new Response(200, [], '{}'),
        ]);
        $calls = 0;
        $client = new Client([
            'handler' => HandlerStack::create($mock),
            'debug' => true,
            'on_stats' => static function () use (&$calls) { ++$calls; },
            'transfer_time' => 0.012,
        ]);
        $api = new AccountApi($client, $config);

        try {
            $this->expectOutputString('');
            self::assertSame(200, $api->getUserWithHttpInfo()[1]);
            self::assertFalse($mock->getLastOptions()['debug']);
            self::assertSame('Bearer test-marker', $mock->getLastRequest()->getHeaderLine('Authorization'));

            try {
                $api->getUserAsync()->wait();
                self::fail('Expected an HTTP error');
            } catch (ApiException $e) {
                self::assertSame(401, $e->getCode());
                self::assertSame(['test-marker'], $e->getResponseHeaders()['X-Test']);
                self::assertSame('{"code":"UNAUTHORIZED"}', $e->getResponseBody());
                self::assertStringNotContainsString('private-path', $e->getMessage());
            }

            try {
                $api->getUserAsync()->wait();
                self::fail('Expected a connection error');
            } catch (ApiException $e) {
                self::assertSame('Connection to the API failed', $e->getMessage());
                self::assertSame(0, $e->getCode());
                self::assertNull($e->getResponseHeaders());
                self::assertNull($e->getResponseBody());
            }

            $config->setDebug(false);
            $api->getUser();
            self::assertFalse($mock->getLastOptions()['debug']);
            self::assertSame(4, $calls);
            self::assertSame([
                'operation=getUser status=200 durationMs=12',
                'operation=getUser status=401 durationMs=12',
                'operation=getUser status=unknown durationMs=12',
            ], file($file, FILE_IGNORE_NEW_LINES));
        } finally {
            unlink($file);
        }
    }

    public function testDefaultDebugUsesHostLogAndPreservesApiErrorCode(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'pix-log-');
        $previous = ini_set('error_log', $file);
        try {
            $config = (new Configuration())->setDebug(true)->setHost('https://example.invalid/private-path');
            $mock = new MockHandler([
                new Response(401, [], '{"errorCode":"UNAUTHORIZED","message":"test-marker"}'),
            ]);
            $api = new AccountApi(new Client(['handler' => HandlerStack::create($mock)]), $config);
            $this->expectOutputString('');
            try {
                $api->getUser();
                self::fail('Expected an HTTP error');
            } catch (ApiException $e) {
                self::assertSame('[401] Error connecting to the API', $e->getMessage());
                self::assertSame('UNAUTHORIZED', $e->getResponseObject()->getErrorCode());
            }

            $log = file_get_contents($file);
            self::assertStringContainsString('operation=getUser status=401 durationMs=0', $log);
            self::assertStringNotContainsString('test-marker', $log);
            self::assertStringNotContainsString('private-path', $log);
        } finally {
            ini_set('error_log', $previous);
            unlink($file);
        }
    }

    public function testRequestWithoutResponseDoesNotExposeTheTransportMessage(): void
    {
        $mock = new MockHandler([new RequestException('test-marker', new Request('GET', '/private-path'))]);
        $api = new AccountApi(new Client(['handler' => $mock]), new Configuration());
        $this->expectException(ApiException::class);
        $this->expectExceptionCode(0);
        $this->expectExceptionMessage('API request failed without a response');
        $api->getUserAsync()->wait();
    }
}
