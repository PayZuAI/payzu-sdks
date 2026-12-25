require 'minitest/autorun'
require 'payzu-pix'

class DatesTest < Minitest::Test
  DATE = '2026-12-01T00:00:00.000-03:00'

  def setup
    @stubs = Faraday::Adapter::Test::Stubs.new
    connection = Faraday.new { |c| c.adapter :test, @stubs }
    client = PayZuPix::ApiClient.new(PayZuPix::Configuration.new)
    client.define_singleton_method(:connection_regular) { connection }
    @api = PayZuPix::ReportsApi.new(client)
  end

  def test_date_filter_is_iso8601
    [Time.iso8601(DATE), DateTime.iso8601(DATE), DATE].each do |date|
      sent = nil
      @stubs.get('/v1/user/bank-statements') { |request| sent = request.params; [200, {}, '{}'] }
      @api.get_user_bank_statements(date, date)

      assert_equal [DATE, DATE], sent.values_at('createdAtFrom', 'createdAtTo')
    end
  end

  def test_date_in_the_body_is_iso8601
    sent = nil
    @stubs.post('/v1/user/report') { |request| sent = JSON.parse(request.body); [200, {}, '{}'] }
    date = Time.iso8601(DATE)
    @api.post_user_report(PayZuPix::PostUserReportRequest.new(date_from: date, date_to: date))

    assert_equal({ 'dateFrom' => DATE, 'dateTo' => DATE }, sent)
  end
end
