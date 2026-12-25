import json
import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import patch
from urllib.parse import parse_qs, urlsplit

import payzu_pix

DATE = datetime(2026, 12, 1, tzinfo=timezone(timedelta(hours=-3)))
SENT = "2026-12-01T00:00:00-03:00"


class DatesTest(unittest.TestCase):
    def setUp(self):
        client = payzu_pix.ApiClient(payzu_pix.Configuration(access_token="test"))
        self.api = payzu_pix.ReportsApi(client)
        patcher = patch.object(client, "call_api", side_effect=ConnectionError)
        self.call_api = patcher.start()
        self.addCleanup(patcher.stop)

    def test_date_filter_is_iso_8601(self):
        with self.assertRaises(ConnectionError):
            self.api.get_user_bank_statements(DATE, DATE)

        query = parse_qs(urlsplit(self.call_api.call_args.args[1]).query)
        self.assertEqual([SENT], query["createdAtFrom"])
        self.assertEqual([SENT], query["createdAtTo"])

    def test_date_in_the_body_is_iso_8601(self):
        with self.assertRaises(ConnectionError):
            self.api.post_user_report(payzu_pix.PostUserReportRequest(dateFrom=DATE, dateTo=DATE))

        body = json.loads(json.dumps(self.call_api.call_args.args[3]))
        self.assertEqual({"dateFrom": SENT, "dateTo": SENT}, body)


if __name__ == "__main__":
    unittest.main()
