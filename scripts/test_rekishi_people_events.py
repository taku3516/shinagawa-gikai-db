#!/usr/bin/env python3
"""年表の本文に名前があるのに人物事典に無かった人物を確かめる。

品川での行動は年表の出典に、生没年は国立国会図書館の典拠データに拠る。
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from check_rekishi_data import extract_object

ROOT = Path(__file__).resolve().parent.parent
REF = "ndl-authorities"
# 典拠データに記録が無い人は、生没年を確かめた別の出典を指定する
OTHER_REF = {"pe-yamada-isaburo": "wakayama-yamada-isaburo"}

# id: (生年, 没年, 結びつく出来事)
PEOPLE = {
    "pe-tokugawa-iemitsu": (1604, 1651, ["ev-1634-myokokuji-garan-saiken", "ev-1637-tokaiji-yochi-sesshu", "ev-1638-tokaiji", "ev-1640-gotenyama-chakai"]),
    "pe-kobori-enshu": (1579, 1647, ["ev-1636-kobori-enshu-kencha"]),
    "pe-mori-hidemoto": (1579, 1650, ["ev-1640-gotenyama-chakai"]),
    "pe-date-tsunamune": (1640, 1711, ["ev-1660-date-tsunamune-ingyo"]),
    "pe-takasugi-shinsaku": (1839, 1867, ["ev-1862-gotenyama-yakiuchi"]),
    "pe-kusaka-genzui": (1840, 1864, ["ev-1862-gotenyama-yakiuchi"]),
    "pe-inoue-kaoru": (1835, 1915, ["ev-1862-gotenyama-yakiuchi"]),
    "pe-minakata-kumagusu": (1867, 1941, ["ev-1885-minakata-omori"]),
    "pe-shibusawa-eiichi": (1840, 1931, ["ev-1900-shirorenga-goshi", "ev-1918-ebara-denki-tetsudo"]),
    "pe-takamine-jokichi": (1854, 1922, ["ev-1908-sankyo-shinagawa", "ev-1937-takamine-kenkyujo"]),
    "pe-shiobara-matasaku": (1877, 1955, ["ev-1908-sankyo-shinagawa"]),
    "pe-suzuki-umetaro": (1874, 1943, ["ev-1908-sankyo-shinagawa", "ev-1921-sankyo-gosei-shu-jikkenjo", "ev-1921-sankyo-chloropicrin", "ev-1923-sankyo-gosei-seishu"]),
    "pe-inoue-teijiro": (1881, 1963, ["ev-1909-danboru"]),
    "pe-yamada-isaburo": (1863, 1913, ["ev-1910-yamada-hikosen"]),
    "pe-ikeda-kikunae": (1864, 1936, ["ev-1925-ikeda-kikunae-tei"]),
    "pe-motoyama-hikoichi": (1853, 1932, ["ev-1929-omori-hi"]),
    "pe-hiramatsu-rijun": (1797, 1881, ["ev-1841-nanen", "ev-1869-fujizuka"]),
    "pe-hosokawa-mitsunao": (1619, 1649, ["ev-1639-tokaiji-meimei-rinsenin"]),
    "pe-koide-yoshichika": (1590, 1668, ["ev-1639-tokaiji-meimei-rinsenin"]),
    "pe-otori-keisuke": (1832, 1911, ["ev-1877-kosaku-bunkyoku"]),
    "pe-hatakeyama-issei": (1881, 1971, ["ev-1920-ebara-osaki"]),
    "pe-goto-keita": (1882, 1959, ["ev-1934-megama-ikegami-gappei", "ev-1942-keihin-dentetsu-tokyu-sanka"]),
    "pe-minamoto-yoritomo": (1147, 1199, ["ev-1184-shinagawa-go"]),
    "pe-hojo-ujitsuna": (1487, 1541, ["ev-1524-ujitsuna-seisatsu"]),
    "pe-tokugawa-ieyasu": (1542, 1616, ["ev-1601-tenma"]),
    "pe-tokugawa-ienari": (1773, 1841, ["ev-1798-kujira"]),
    "pe-torii-yozo": (1796, 1873, ["ev-1842-kyokoin-ryozen-ento"]),
    "pe-sanjo-sanetomi": (1837, 1891, ["ev-1873-kogyosha"]),
    "pe-kato-kanju": (1892, 1978, ["ev-1936-dai19kai-sosenkyo", "ev-1937-dai20kai-sosenkyo"]),
    "pe-aso-hisashi": (1891, 1940, ["ev-1936-dai19kai-sosenkyo", "ev-1937-dai20kai-sosenkyo"]),
    "pe-shiba-teikichi": (1869, 1939, ["ev-1936-dai19kai-sosenkyo", "ev-1937-dai20kai-sosenkyo"]),
    "pe-makino-shizuo": (1875, 1943, ["ev-1936-dai19kai-sosenkyo", "ev-1937-dai20kai-sosenkyo"]),
    "pe-miwa-juso": (1894, 1956, ["ev-1937-dai20kai-sosenkyo"]),
    "pe-kato-shidzue": (1897, 2001, ["ev-1946-sengo-hatsu-sosenkyo", "ev-1947-shugiin-sosenkyo-tokyo2"]),
    "pe-kikuchi-yoshiro": (1890, 1990, ["ev-1947-shugiin-sosenkyo-tokyo2"]),
    "pe-dan-takuma": (1858, 1932, ["ev-1900-shirorenga-goshi"]),
    "pe-magoshi-kyohei": (1844, 1933, ["ev-1900-shirorenga-goshi"]),
}


def load(name: str, key: str) -> dict:
    source = (ROOT / "data" / name).read_text(encoding="utf-8")
    return extract_object(source, f"window.SHINAGAWA_DB.{key}")


class PeopleFromEventsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.people = {p["id"]: p for p in load("rekishi-people.js", "rekishiPeople")["items"]}
        cls.events = load("rekishi-events.js", "rekishiEvents")["items"]

    def test_years_and_authority_source(self) -> None:
        for pid, (birth, death, _) in PEOPLE.items():
            person = self.people[pid]
            self.assertEqual((person["birthYear"], person["deathYear"]), (birth, death), pid)
            self.assertIn(OTHER_REF.get(pid, REF), {s["ref"] for s in person["sources"]}, pid)

    def test_events_link_to_each_person(self) -> None:
        for pid, (_, _, expected) in PEOPLE.items():
            linked = {e["id"] for e in self.events if pid in e.get("relatedPeople", [])}
            self.assertEqual(linked, set(expected), pid)

    def test_discrepancies_are_recorded_on_the_person(self) -> None:
        # 人物ページは人物自身の variants しか表示しないので、年表側の注記は引き継がれない
        for pid in ("pe-yamada-isaburo", "pe-inoue-teijiro", "pe-takasugi-shinsaku",
                    "pe-kusaka-genzui", "pe-shiobara-matasaku"):
            self.assertTrue(self.people[pid].get("variants"), pid)

    def test_no_event_lists_the_same_person_twice(self) -> None:
        # 画面は配列をそのまま描くので、重複すると人物欄が2つ出る
        for event in self.events:
            ids = event.get("relatedPeople", [])
            self.assertEqual(len(ids), len(set(ids)), event["id"])

    def test_rijun_birth_year_discrepancy_is_recorded(self) -> None:
        self.assertTrue(self.people["pe-hiramatsu-rijun"].get("variants"))

    def test_recorded_people_are_linked_to_events(self) -> None:
        # 登録済みの人物は作り直さず、出来事から結ぶ
        for pid, event_id in (("pe-matsuoka-komakichi", "ev-1947-shugiin-sosenkyo-tokyo2"),
                              ("pe-masuda-takashi", "ev-1900-shirorenga-goshi")):
            event = next(e for e in self.events if e["id"] == event_id)
            self.assertIn(pid, event.get("relatedPeople", []), event_id)

    def test_no_person_is_recorded_twice(self) -> None:
        names = [p["name"] for p in load("rekishi-people.js", "rekishiPeople")["items"]]
        self.assertEqual(sorted({n for n in names if names.count(n) > 1}), [])


if __name__ == "__main__":
    unittest.main()
