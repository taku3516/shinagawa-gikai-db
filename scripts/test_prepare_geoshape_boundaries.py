"""prepare_geoshape_boundaries.py の、境界データの変換とまとめ方を確かめる。"""

from __future__ import annotations

import json
import unittest

from scripts import prepare_geoshape_boundaries as pg


def square(x: float, y: float, size: float = 0.01) -> dict:
    ring = [[x, y], [x + size, y], [x + size, y + size], [x, y + size], [x, y]]
    return {"type": "MultiPolygon", "coordinates": [[ring]]}


class SourceKindTest(unittest.TestCase):
    def test_hensen_db_features_carry_start_and_end_year(self) -> None:
        # 行政界変遷DBの地物だけが STARTYEAR / ENDYEAR を持つ（国土数値情報のものは N03_* だけ）
        self.assertEqual(pg.source_kind({"STARTYEAR": 1932, "ENDYEAR": 1942}), "hensen")

    def test_kokudo_features_have_only_n03_properties(self) -> None:
        self.assertEqual(pg.source_kind({"N03_004": "品川区", "N03_007": "13109"}), "kokudo")


class RoundingTest(unittest.TestCase):
    def test_coordinates_are_rounded_to_digits(self) -> None:
        geometry = square(139.7304999, 35.6090661)
        rounded = pg.round_geometry(geometry, 5)
        self.assertEqual(rounded["coordinates"][0][0][0], [139.7305, 35.60907])

    def test_rounding_drops_consecutive_duplicate_points(self) -> None:
        # 丸めると同じ点が並ぶことがある。並んだ点は1つにまとめる（閉じた環の終点は残す）
        ring = [[0.0, 0.0], [0.000001, 0.000001], [1.0, 0.0], [1.0, 1.0], [0.0, 0.0]]
        rounded = pg.round_geometry({"type": "Polygon", "coordinates": [ring]}, 4)
        self.assertEqual(rounded["coordinates"][0][0], [[0.0, 0.0], [1.0, 0.0], [1.0, 1.0], [0.0, 0.0]])

    def test_polygon_is_promoted_to_multipolygon(self) -> None:
        ring = [[0, 0], [1, 0], [1, 1], [0, 0]]
        rounded = pg.round_geometry({"type": "Polygon", "coordinates": [ring]}, 4)
        self.assertEqual(rounded["type"], "MultiPolygon")
        self.assertEqual(len(rounded["coordinates"]), 1)


class GroupSnapshotsTest(unittest.TestCase):
    def test_same_shape_on_consecutive_dates_is_one_snapshot(self) -> None:
        a = square(139.70, 35.60)
        snapshots = [("1932-12-31", "hensen", a), ("1933-12-31", "hensen", a), ("1934-12-31", "hensen", a)]
        groups = pg.group_snapshots(snapshots)
        self.assertEqual(len(groups), 1)
        self.assertEqual((groups[0]["from"], groups[0]["to"], groups[0]["count"]), ("1932-12-31", "1934-12-31", 3))

    def test_differences_below_the_digit_limit_do_not_make_a_new_snapshot(self) -> None:
        # 4桁（約10m）より小さい違いは、データの更新による揺れとみなして同じ形にまとめる
        a = square(139.70, 35.60)
        b = square(139.700004, 35.600004)
        self.assertEqual(len(pg.group_snapshots([("2010-10-01", "kokudo", a), ("2011-03-31", "kokudo", b)])), 1)

    def test_a_real_change_starts_a_new_snapshot(self) -> None:
        a, b = square(139.70, 35.60), square(139.70, 35.60, 0.02)
        groups = pg.group_snapshots([("2014-04-01", "kokudo", a), ("2015-01-01", "kokudo", b)])
        self.assertEqual([g["from"] for g in groups], ["2014-04-01", "2015-01-01"])

    def test_sources_are_never_merged_even_when_the_shape_matches(self) -> None:
        # 出典が違えば、形が同じでも別の資料として並べる（点線・実線を混ぜないため）
        a = square(139.70, 35.60)
        groups = pg.group_snapshots([("1947-12-31", "hensen", a), ("1950-10-01", "kokudo", a)])
        self.assertEqual([g["source"] for g in groups], ["hensen", "kokudo"])

    def test_interleaved_sources_each_keep_their_own_runs(self) -> None:
        # 実データでは 1950-10-01（国土）と 1950-12-31（DB）のように日付が交互に並ぶ
        a, b = square(139.70, 35.60), square(139.70, 35.60, 0.02)
        snapshots = [("1947-12-31", "hensen", a), ("1950-10-01", "kokudo", b),
                     ("1950-12-31", "hensen", a), ("1955-10-01", "kokudo", b)]
        groups = pg.group_snapshots(snapshots)
        self.assertEqual([(g["source"], g["from"], g["to"]) for g in groups],
                         [("hensen", "1947-12-31", "1950-12-31"), ("kokudo", "1950-10-01", "1955-10-01")])

    def test_snapshots_are_ordered_by_first_date(self) -> None:
        a, b = square(139.70, 35.60), square(139.70, 35.60, 0.02)
        groups = pg.group_snapshots([("2015-01-01", "kokudo", b), ("1950-10-01", "kokudo", a)])
        self.assertEqual([g["from"] for g in groups], ["1950-10-01", "2015-01-01"])

    def test_geometry_in_output_is_rounded_to_output_digits(self) -> None:
        groups = pg.group_snapshots([("2020-01-01", "kokudo", square(139.7304999, 35.6090661))])
        self.assertEqual(groups[0]["geometry"]["coordinates"][0][0][0], [139.7305, 35.60907])


class PartsTest(unittest.TestCase):
    """1つの時点の形は、名前の付いた区域（parts）の並びで持つ。"""

    def test_as_parts_moves_the_geometry_under_the_name(self) -> None:
        groups = pg.group_snapshots([("1950-10-01", "kokudo", square(139.70, 35.60))])
        pg.as_parts(groups, "品川区")
        self.assertNotIn("geometry", groups[0])
        self.assertEqual([p["name"] for p in groups[0]["parts"]], ["品川区"])
        self.assertEqual(groups[0]["parts"][0]["geometry"]["type"], "MultiPolygon")


class CompanionTest(unittest.TestCase):
    """合併前の荏原区を、同じ時点の品川区に添える。"""

    def groups(self, ward_dates: list[str], ebara_dates: list[str]):
        # 日付ごとに形を変える（同じ形が続くと1つにまとまり、時点の違いを試せない）
        ward = pg.group_snapshots([(d, "hensen", square(139.70, 35.60, 0.01 * (i + 1))) for i, d in enumerate(ward_dates)])
        ebara = pg.group_snapshots([(d, "hensen", square(139.68, 35.60, 0.01 * (i + 1))) for i, d in enumerate(ebara_dates)])
        pg.as_parts(ward, "品川区")
        return ward, ebara

    def test_ebara_is_attached_to_each_snapshot_before_the_merger(self) -> None:
        ward, ebara = self.groups(["1932-12-31", "1946-12-31"], ["1932-12-31", "1946-12-31"])
        pg.attach_companions(ward, "荏原区", ebara)
        self.assertEqual([p["name"] for p in ward[0]["parts"]], ["品川区", "荏原区"])
        self.assertEqual(ward[0]["parts"][1]["geometry"]["coordinates"][0][0][0], [139.68, 35.6])
        self.assertIn("荏原区", ward[0]["note"])

    def test_snapshots_after_the_merger_get_nothing(self) -> None:
        ward, ebara = self.groups(["1947-12-31"], ["1946-12-31"])
        pg.attach_companions(ward, "荏原区", ebara)
        self.assertEqual(([p["name"] for p in ward[0]["parts"]], ward[0]["note"]), (["品川区"], ""))

    def test_a_missing_companion_for_a_date_is_an_error(self) -> None:
        # 荏原区の形が無い時点があるのに、黙って品川区だけ描かない
        ward, ebara = self.groups(["1932-12-31", "1946-12-31"], ["1932-12-31"])
        with self.assertRaises(pg.BoundaryError):
            pg.attach_companions(ward, "荏原区", ebara)

    def test_kokudo_snapshots_are_not_touched(self) -> None:
        ward = pg.group_snapshots([("1950-10-01", "kokudo", square(139.70, 35.60))])
        pg.as_parts(ward, "品川区")
        pg.attach_companions(ward, "荏原区", [])
        self.assertEqual(len(ward[0]["parts"]), 1)


class PeriodsTest(unittest.TestCase):
    """1932年より前は、町村ごとの形を同じ時点に並べる。"""

    def town(self, dates: list[str], x: float, grow_at: str | None = None):
        return pg.group_snapshots([(d, "kokudo", square(x, 35.60, 0.02 if grow_at and d >= grow_at else 0.01)) for d in dates])

    def test_towns_are_listed_together_for_each_period(self) -> None:
        dates = ["1920-01-01", "1920-12-31"]
        periods = pg.combine_periods([("品川町", self.town(dates, 139.70)), ("大井町", self.town(dates, 139.72))], dates)
        self.assertEqual(len(periods), 1)
        self.assertEqual([p["name"] for p in periods[0]["parts"]], ["品川町", "大井町"])
        self.assertEqual((periods[0]["from"], periods[0]["to"], periods[0]["count"]), ("1920-01-01", "1920-12-31", 2))

    def test_a_change_in_any_town_starts_a_new_period(self) -> None:
        dates = ["1920-01-01", "1920-12-31", "1921-12-31"]
        periods = pg.combine_periods([("品川町", self.town(dates, 139.70, "1921-12-31")), ("大井町", self.town(dates, 139.72))], dates)
        self.assertEqual([(p["from"], p["to"]) for p in periods], [("1920-01-01", "1920-12-31"), ("1921-12-31", "1921-12-31")])

    def test_a_town_that_does_not_exist_yet_or_any_more_is_left_out(self) -> None:
        # 平塚村は1926年まで、荏原町は1927年から（実データ）。重ならない町村を同じ並びに入れる
        dates = ["1926-12-31", "1927-12-31"]
        periods = pg.combine_periods([("平塚村", self.town(dates[:1], 139.70)), ("荏原町", self.town(dates[1:], 139.70))], dates)
        self.assertEqual([[p["name"] for p in x["parts"]] for x in periods], [["平塚村"], ["荏原町"]])

    def test_period_ids_do_not_collide_with_the_ward_snapshots(self) -> None:
        dates = ["1920-01-01"]
        periods = pg.combine_periods([("品川町", self.town(dates, 139.70))], dates)
        self.assertEqual(periods[0]["id"], "kokudo-19200101")
        self.assertEqual(periods[0]["source"], "kokudo")

    def test_pre_ward_note_says_part_of_todays_area_is_not_covered(self) -> None:
        dates = ["1920-01-01"]
        periods = pg.combine_periods([("品川町", self.town(dates, 139.70))], dates)
        self.assertIn("1932年", periods[0]["note"])
        self.assertIn("含まれていません", periods[0]["note"])

    def test_no_dates_in_common_is_an_error(self) -> None:
        with self.assertRaises(pg.BoundaryError):
            pg.combine_periods([("品川町", [])], ["1920-01-01"])


class TopojsonTest(unittest.TestCase):
    TOPOLOGY = {
        "type": "Topology",
        "transform": {"scale": [0.001, 0.001], "translate": [139.0, 35.0]},
        "arcs": [
            [[0, 0], [10, 0], [0, 10]],      # (0,0) → (10,0) → (10,10)
            [[10, 10], [-10, 0], [0, -10]],  # (10,10) → (0,10) → (0,0)
            [[10, 0], [10, 0], [0, 10], [-10, 0], [0, -10]],  # 隣のます目
        ],
        "objects": {
            "town": {"type": "GeometryCollection", "geometries": [
                {"type": "Polygon", "arcs": [[0, 1]], "properties": {"KEY_CODE": "13109001001", "S_NAME": "荏原一丁目"}},
                {"type": "Polygon", "arcs": [[2]], "properties": {"KEY_CODE": "13109001002", "S_NAME": "荏原二丁目"}},
            ]},
        },
    }

    def test_arcs_are_decoded_with_transform(self) -> None:
        features = pg.decode_topojson(self.TOPOLOGY, "town")
        ring = features[0]["geometry"]["coordinates"][0][0]
        self.assertEqual([[round(x, 3), round(y, 3)] for x, y in ring],
                         [[139.0, 35.0], [139.01, 35.0], [139.01, 35.01], [139.0, 35.01], [139.0, 35.0]])
        self.assertEqual(features[0]["properties"]["S_NAME"], "荏原一丁目")

    def test_reversed_arc_reference_is_walked_backwards(self) -> None:
        topology = json.loads(json.dumps(self.TOPOLOGY))
        topology["objects"]["town"]["geometries"][1]["arcs"] = [[~1, ~0]]  # 弧1と弧0を逆向きに
        ring = pg.decode_topojson(topology, "town")[1]["geometry"]["coordinates"][0][0]
        self.assertEqual(ring[0], ring[-1])
        self.assertEqual(len(ring), 5)

    def test_unknown_object_name_is_an_error(self) -> None:
        with self.assertRaises(pg.BoundaryError):
            pg.decode_topojson(self.TOPOLOGY, "nothing")


class TownTest(unittest.TestCase):
    def test_town_keeps_code_name_and_rounded_geometry(self) -> None:
        feature = {"type": "Feature", "geometry": square(139.7304999, 35.6090661),
                   "properties": {"KEY_CODE": "13109001001", "S_NAME": "荏原一丁目", "AREA": 121469.654}}
        town = pg.town_record(feature)
        self.assertEqual(town["code"], "13109001001")
        self.assertEqual(town["name"], "荏原一丁目")
        self.assertEqual(town["geometry"]["coordinates"][0][0][0], [139.7305, 35.60907])
        self.assertNotIn("area", town)

    def test_water_area_is_not_a_town(self) -> None:
        # 国勢調査の境界には、名前も人口も無い水面調査区（HCODE 8154）が1つ入っている。町丁ではない
        feature = {"type": "Feature", "geometry": square(139.7, 35.6),
                   "properties": {"KEY_CODE": "131090280", "S_NAME": None, "HCODE": 8154}}
        self.assertTrue(pg.is_water_area(feature))
        self.assertFalse(pg.is_water_area({"properties": {"KEY_CODE": "1", "S_NAME": "荏原一丁目", "HCODE": 8101}}))

    def test_unnamed_area_that_is_not_water_stays_an_error(self) -> None:
        # 水面以外で名前が無いのは想定外。黙って捨てずに止める
        feature = {"type": "Feature", "geometry": square(139.7, 35.6),
                   "properties": {"KEY_CODE": "1", "S_NAME": None, "HCODE": 8101}}
        self.assertFalse(pg.is_water_area(feature))
        with self.assertRaises(pg.BoundaryError):
            pg.town_record(feature)

    def test_population_and_households_are_kept_when_present(self) -> None:
        feature = {"type": "Feature", "geometry": square(139.7, 35.6),
                   "properties": {"KEY_CODE": "1", "S_NAME": "荏原一丁目", "JINKO": 3123, "SETAI": 1905}}
        town = pg.town_record(feature)
        self.assertEqual((town["population"], town["households"]), (3123, 1905))

    def test_town_without_a_name_is_an_error(self) -> None:
        feature = {"type": "Feature", "geometry": square(139.7, 35.6), "properties": {"KEY_CODE": "1"}}
        with self.assertRaises(pg.BoundaryError):
            pg.town_record(feature)


class PayloadTest(unittest.TestCase):
    def payload(self) -> dict:
        groups = pg.group_snapshots([("1932-12-31", "hensen", square(139.70, 35.60)),
                                     ("2023-01-01", "kokudo", square(139.70, 35.60, 0.02))])
        towns = [{"code": "13109001001", "name": "荏原一丁目", "geometry": square(139.7, 35.6)}]
        return pg.build_payload(groups, towns, "2026-12-18")

    def test_payload_names_the_sources_with_their_credit(self) -> None:
        payload = self.payload()
        self.assertEqual(set(payload["sources"]), {"hensen", "kokudo", "town"})
        for source in payload["sources"].values():
            self.assertTrue(source["label"] and source["credit"] and source["url"].startswith("https://"))

    def test_payload_credits_geoshape_with_doi(self) -> None:
        credits = json.dumps(self.payload()["sources"], ensure_ascii=False)
        self.assertIn("doi:10.20676/00000447", credits)
        self.assertIn("doi:10.20676/00000450", credits)
        self.assertIn("CODH", credits)

    def test_every_snapshot_has_an_id_and_known_source(self) -> None:
        payload = self.payload()
        ids = [s["id"] for s in payload["snapshots"]]
        self.assertEqual(len(ids), len(set(ids)))
        for snapshot in payload["snapshots"]:
            self.assertIn(snapshot["source"], payload["sources"])

    def test_payload_without_snapshots_is_an_error(self) -> None:
        with self.assertRaises(pg.BoundaryError):
            pg.build_payload([], [], "2026-12-18")


class WriteJsTest(unittest.TestCase):
    def test_output_is_a_javascript_assignment_that_parses_back(self) -> None:
        payload = {"schemaVersion": 1, "snapshots": [], "towns": []}
        text = pg.render_js(payload)
        prefix = "window.SHINAGAWA_DB.rekishiBoundaries = "
        self.assertIn(prefix, text)
        body = text[text.index(prefix) + len(prefix):].rstrip().rstrip(";")
        self.assertEqual(json.loads(body), payload)


if __name__ == "__main__":
    unittest.main()
