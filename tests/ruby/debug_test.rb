require 'minitest/autorun'
require 'stringio'
require 'payzu-pix'

class DebugTest < Minitest::Test
  def setup
    @output = StringIO.new
    @config = PayZuPix::Configuration.new
    @config.access_token = 'token-marker'
    @config.debugging = true
    @config.logger = Logger.new(@output)
    @config.logger.formatter = proc { |_, _, _, message| "#{message}\n" }
    @stubs = Faraday::Adapter::Test::Stubs.new
    connection = Faraday.new { |c| c.adapter :test, @stubs }
    @client = PayZuPix::ApiClient.new(@config)
    @client.define_singleton_method(:connection_regular) { connection }
    @api = PayZuPix::WithdrawalsApi.new(@client)
    @withdrawal = PayZuPix::PostWithdrawRequest.new(amount: 1, pix_key: 'pix-marker', pix_type: 'evp')
  end

  def stub_withdrawal(status)
    @stubs.post('/v1/withdraw') do |request|
      assert_equal 'Bearer token-marker', request.request_headers['Authorization']
      assert_includes request.body, 'pix-marker'
      body = status == 200 ? '{"id":"response-marker"}' : '{"errorCode":"PZC210","message":"body-marker"}'
      [status, { 'Content-Type' => 'application/json', 'X-Test' => 'header-marker' }, body]
    end
  end

  def assert_summary(status, operation = 'WithdrawalsApi.post_withdraw')
    assert_match(/\Aoperation=#{Regexp.escape(operation)} status=#{status} durationMs=\d+\n\z/, @output.string)
  end

  def test_success
    stub_withdrawal(200)
    data, status, headers = @api.post_withdraw_with_http_info(@withdrawal)
    assert_equal 'response-marker', data.id
    assert_equal 200, status
    assert_equal 'header-marker', headers['X-Test']
    assert_summary(200)
  end

  def test_rejection
    stub_withdrawal(400)
    error = assert_raises(PayZuPix::ApiError) { @api.post_withdraw(@withdrawal) }
    assert_equal 400, error.code
    assert_equal 'PZC210', JSON.parse(error.response_body)['errorCode']
    assert_summary(400)
  end

  def test_transport_failure
    @stubs.post('/v1/withdraw') { raise Faraday::TimeoutError, 'timeout-marker' }
    assert_raises(PayZuPix::ApiError) { @api.post_withdraw(@withdrawal) }
    assert_summary('unknown')
  end

  def test_logger_failure_preserves_the_api_error
    @config.logger.define_singleton_method(:debug) { |_| raise IOError }
    stub_withdrawal(400)
    error = assert_raises(PayZuPix::ApiError) { @api.post_withdraw(@withdrawal) }
    assert_equal 400, error.code
  end

  def test_disabled
    @config.debugging = false
    stub_withdrawal(200)
    @api.post_withdraw(@withdrawal)
    assert_empty @output.string
  end

  def test_download_does_not_log_a_header_derived_filename_or_transaction_id
    @config.return_binary_data = false
    @stubs.get('/v1/pix/qr-code/id-marker') do
      [200, { 'Content-Disposition' => 'attachment; filename=filename-marker.png' }, 'png-marker']
    end
    download = PayZuPix::PixOperationsApi.new(@client).get_pix_qrcode('id-marker')
    assert_instance_of Tempfile, download
    assert_summary(200, 'PixOperationsApi.get_pix_qrcode')
  ensure
    download&.unlink
  end

  def test_raw_operation_and_path_are_not_logged
    @stubs.get('/v1/path-marker') { [200, {}, ''] }
    @client.call_api(:GET, '/path-marker', operation: :'operation-marker', header_params: {})
    assert_summary(200, 'unknown')
  end
end
