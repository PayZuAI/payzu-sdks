<?php

use GuzzleHttp\Client;
use GuzzleHttp\Handler\MockHandler;
use GuzzleHttp\HandlerStack;
use GuzzleHttp\Psr7\Query;
use GuzzleHttp\Psr7\Response;
use PayZu\Pix\Api\ReportsApi;
use PayZu\Pix\Configuration;
use PayZu\Pix\Model\PostUserReportRequest;
use PHPUnit\Framework\TestCase;
use Psr\Http\Message\RequestInterface;

final class RequestParametersTest extends TestCase
{
    public function testDateFiltersAcceptDateObjectsAndText(): void
    {
        $date = '2026-12-01T00:00:00-03:00';

        foreach ([new DateTime($date), new DateTimeImmutable($date), $date] as $value) {
            $query = $this->sentQuery(static fn (ReportsApi $api) => $api->getUserBankStatements($value, $value));

            self::assertSame($date, $query['createdAtFrom']);
            self::assertSame($date, $query['createdAtTo']);
        }
    }

    public function testDatesInTheBodyAcceptDateObjects(): void
    {
        $date = '2026-12-01T00:00:00-03:00';
        $report = new PostUserReportRequest(['date_from' => new DateTime($date), 'date_to' => new DateTimeImmutable($date)]);
        $request = $this->sentRequest(static fn (ReportsApi $api) => $api->postUserReport($report));

        self::assertSame(['dateFrom' => $date, 'dateTo' => $date], json_decode((string) $request->getBody(), true));
    }

    public function testBooleanFiltersAreSentAsTrueAndFalse(): void
    {
        foreach (['true' => true, 'false' => false] as $expected => $value) {
            $query = $this->sentQuery(static fn (ReportsApi $api) => $api->getUserTransactions(has_qr_code: $value));

            self::assertSame($expected, $query['hasQrCode']);
        }
    }

    public function testBodyThatCannotBeEncodedIsAnInvalidArgument(): void
    {
        $this->expectException(InvalidArgumentException::class);

        $report = new PostUserReportRequest(['date_from' => "\xB1\x31", 'date_to' => '2026-12-01T00:00:00-03:00']);
        $this->sentRequest(static fn (ReportsApi $api) => $api->postUserReport($report));
    }

    private function sentQuery(callable $call): array
    {
        return Query::parse($this->sentRequest($call)->getUri()->getQuery());
    }

    private function sentRequest(callable $call): RequestInterface
    {
        $mock = new MockHandler([new Response(200, [], '{}')]);
        $client = new Client(['handler' => HandlerStack::create($mock)]);
        $call(new ReportsApi($client, (new Configuration())->setAccessToken('test')));

        return $mock->getLastRequest();
    }
}
