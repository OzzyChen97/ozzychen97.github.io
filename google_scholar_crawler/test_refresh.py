import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import patch

import main


class RefreshTests(unittest.TestCase):
    def setUp(self):
        self.now = datetime.now(timezone.utc)
        self.previous = {
            "updated": (self.now - timedelta(hours=1)).isoformat(),
            "citedby": 10,
            "publications": {"p": {"num_citations": 5}},
        }

    def test_archive_must_be_newer(self):
        for age in (1, 2):
            with self.assertRaises(main.ScholarTemporarilyUnavailable):
                main.check_fallback(self.previous, "wayback", self.now - timedelta(hours=age), self.previous)

    def test_proxy_or_archive_must_not_regress(self):
        for route in ("translate", "wayback"):
            for update in ({"citedby": 9}, {"publications": {}}, {"publications": {"p": {"num_citations": 4}}}):
                with self.subTest(route=route, update=update), self.assertRaises(main.ScholarTemporarilyUnavailable):
                    main.check_fallback({**self.previous, **update}, route, self.now, self.previous)

    def test_live_corrections_are_allowed(self):
        main.check_fallback({**self.previous, "citedby": 9}, "direct", self.now, self.previous)

    def test_archive_timestamp_survives_publication(self):
        capture = self.now - timedelta(minutes=20)
        candidate = {**self.previous, "citedby": 11}
        with patch.dict(main.FETCHERS, {"wayback": lambda *_: ("html", capture)}), \
             patch.object(main, "parse_author", return_value=candidate):
            result = main.fetch_author("test-profile", ["wayback"], self.previous)
        self.assertEqual(result["updated"], capture.isoformat())
        self.assertEqual(result["source_route"], "wayback")

    def test_starred_count_and_uncited_row(self):
        self.assertEqual(main.parse_number("17 *"), 17)
        self.assertEqual(main.parse_number(""), 0)
