"""事業ごとの記録と、会議録の質疑・請願を結ぶ処理の検査。"""

from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock
from dataclasses import dataclass

from scripts import prepare_jigyo_relations as rel


@dataclass
class StubPerson:
    """名簿の1人分（resolve_speaker.Person のうち、使う部分だけ）。"""

    id: str
    name: str
    start: str = "2000-01-01"
    end: str = "9999-12-31"

    def in_office(self, date: str) -> bool:
        return self.start <= date <= self.end


class NormalizeTest(unittest.TestCase):
    def test_width_and_spaces_are_unified(self) -> None:
        # 全角数字・空白・英字の大小の揺れを吸収する
        self.assertEqual(rel.normalize_text("児童　館 運営ＡＢ１"), "児童館運営ab1")

    def test_none_and_empty(self) -> None:
        self.assertEqual(rel.normalize_text(None), "")
        self.assertEqual(rel.normalize_text(""), "")


class EligibleNamesTest(unittest.TestCase):
    def test_short_names_are_skipped(self) -> None:
        # 4文字以下は一般語と区別できない（「広報」「防災」など）
        names, skipped = rel.eligible_names({"r07": ["広報活動", "防災訓練運営事業"]})
        self.assertEqual(set(names), {rel.normalize_text("防災訓練運営事業")})
        self.assertEqual(skipped["short"], 1)

    def test_five_characters_is_the_threshold(self) -> None:
        names, _ = rel.eligible_names({"r07": ["abcde", "abcd"]})
        self.assertEqual(set(names), {"abcde"})

    def test_duplicate_within_year_is_skipped(self) -> None:
        # 同じ評価年度に同名の事業が2つ以上あれば、どちらの事業か決められない
        names, skipped = rel.eligible_names({"r07": ["学校図書館運営", "学校図書館運営", "区民農園運営事業"]})
        self.assertEqual(set(names), {rel.normalize_text("区民農園運営事業")})
        self.assertEqual(skipped["ambiguous"], 1)

    def test_duplicate_in_other_year_blocks_the_name(self) -> None:
        # 別の年度で同名が重なっていた名前は、どの年度でも結ばない
        names, skipped = rel.eligible_names({
            "r05": ["学校図書館運営", "学校図書館運営"],
            "r07": ["学校図書館運営", "区民農園運営事業"],
        })
        self.assertEqual(set(names), {rel.normalize_text("区民農園運営事業")})
        self.assertEqual(skipped["ambiguous"], 1)

    def test_same_name_across_years_is_one_name(self) -> None:
        names, skipped = rel.eligible_names({"r06": ["区民農園運営事業"], "r07": ["区民農園運営事業"]})
        self.assertEqual(set(names), {rel.normalize_text("区民農園運営事業")})
        self.assertEqual(skipped["ambiguous"], 0)


class FindMentionsTest(unittest.TestCase):
    def setUp(self) -> None:
        self.names = {rel.normalize_text(n) for n in ["防災訓練運営事業", "総合防災訓練運営事業", "区民農園運営事業"]}
        self.index = rel.build_index(self.names)

    def test_finds_name_ignoring_width_and_spaces(self) -> None:
        text = rel.normalize_text("区民農園　運営事業について伺います")
        self.assertEqual(rel.find_mentions(text, self.index), {"区民農園運営事業"})

    def test_longer_name_hides_the_name_inside_it(self) -> None:
        # 長い事業名の一部として現れただけの短い事業名は、言及に数えない
        text = rel.normalize_text("総合防災訓練運営事業の成果を伺います")
        self.assertEqual(rel.find_mentions(text, self.index), {"総合防災訓練運営事業"})

    def test_short_name_alone_is_still_found(self) -> None:
        text = rel.normalize_text("総合防災訓練運営事業と、防災訓練運営事業の違いは")
        self.assertEqual(rel.find_mentions(text, self.index),
                         {"総合防災訓練運営事業", "防災訓練運営事業"})

    def test_no_mention(self) -> None:
        self.assertEqual(rel.find_mentions(rel.normalize_text("関係のない話"), self.index), set())


class MemberSpeakerTest(unittest.TestCase):
    def test_committee_member_counts(self) -> None:
        self.assertTrue(rel.is_member_speaker("あくつ委員", "committee"))
        self.assertTrue(rel.is_member_speaker("石田（ち）委員", "committee"))

    def test_chair_and_officials_do_not_count(self) -> None:
        for speaker in ["こしば委員長", "あくつ副委員長", "守屋スポーツ推進課長", "森澤区長", ""]:
            with self.subTest(speaker=speaker):
                self.assertFalse(rel.is_member_speaker(speaker, "committee"))

    def test_plenary_member_counts_but_not_the_chair(self) -> None:
        self.assertTrue(rel.is_member_speaker("まつざわ和昌議員", "plenary"))
        for speaker in ["渡辺議長", "副議長", "森澤区長", "伊崎教育長"]:
            with self.subTest(speaker=speaker):
                self.assertFalse(rel.is_member_speaker(speaker, "plenary"))


class PlenaryMemberTest(unittest.TestCase):
    def setUp(self) -> None:
        self.people = [
            StubPerson("a", "まつざわ　和昌"),
            StubPerson("b", "田中 太郎", end="2023-04-30"),
            StubPerson("c", "田中太郎", start="2023-05-01"),
            StubPerson("d", "鈴木 花子", start="2001-01-01", end="2020-01-01"),
            StubPerson("e", "鈴木花子", start="2010-01-01", end="2030-01-01"),
        ]
        self.index = rel.people_by_name(self.people)

    def test_full_name_match(self) -> None:
        self.assertEqual(rel.plenary_member("まつざわ和昌議員", "2025-02-19", self.index), "a")

    def test_in_office_on_the_date_decides(self) -> None:
        self.assertEqual(rel.plenary_member("田中太郎議員", "2022-01-01", self.index), "b")
        self.assertEqual(rel.plenary_member("田中太郎議員", "2024-01-01", self.index), "c")

    def test_ambiguous_or_unknown_gives_none(self) -> None:
        # 同名が同時に在職していれば決め打たない／名簿に無い名前は None
        self.assertIsNone(rel.plenary_member("鈴木花子議員", "2015-01-01", self.index))
        self.assertIsNone(rel.plenary_member("知らない人議員", "2015-01-01", self.index))


def minutes(session_id: str, date: str, voices: list[tuple[str, str]], **extra) -> dict:
    return {"id": session_id, "dateIso": date, "venue": extra.pop("venue", "区民委員会"),
            "voices": [{"i": index, "speaker": speaker, "text": text}
                       for index, (speaker, text) in enumerate(voices, start=1)], **extra}


class SpeechHitsTest(unittest.TestCase):
    def setUp(self) -> None:
        self.names = {rel.normalize_text("区民農園運営事業"), rel.normalize_text("総合防災訓練運営事業")}
        self.index = rel.build_index(self.names)
        self.registry = lambda speaker, date: {"あくつ委員": "akutsu"}.get(speaker)

    def hits(self, doc: dict, kind: str = "committee"):
        return rel.speech_hits(doc, kind, self.index, self.registry)

    def test_member_speech_is_counted_with_voice_number_and_member(self) -> None:
        doc = minutes("r07-1", "2025-02-01", [
            ("こしば委員長", "区民農園運営事業について、ご質問をどうぞ。"),
            ("あくつ委員", "区民農園運営事業の利用状況を伺います。"),
            ("担当課長", "区民農園運営事業は、昨年度…"),
        ])
        self.assertEqual(self.hits(doc), {
            "区民農園運営事業": [["c", "r07-1", 2, "2025-02-01", "あくつ委員", "akutsu", "区民委員会"]],
        })

    def test_unresolved_member_keeps_raw_speaker_and_null_id(self) -> None:
        doc = minutes("r07-1", "2025-02-01", [("不明委員", "総合防災訓練運営事業の予算は")])
        hits = self.hits(doc)
        self.assertEqual(hits["総合防災訓練運営事業"][0][4:6], ["不明委員", None])

    def test_one_hit_per_voice_even_if_the_name_repeats(self) -> None:
        doc = minutes("r07-1", "2025-02-01", [("あくつ委員", "区民農園運営事業は、区民農園運営事業として…")])
        self.assertEqual(len(self.hits(doc)["区民農園運営事業"]), 1)

    def test_plenary_uses_plenary_kind_and_venue(self) -> None:
        doc = minutes("r07-20250219-honkaigi", "2025-02-19", [("まつざわ和昌議員", "区民農園運営事業を")],
                      title="2025年2月19日 令和７年_第１回定例会（第１日目）")
        hits = rel.speech_hits(doc, "plenary", self.index, lambda speaker, date: "a")
        self.assertEqual(hits["区民農園運営事業"][0][0], "p")
        self.assertEqual(hits["区民農園運営事業"][0][6], "本会議")
        self.assertEqual(hits["区民農園運営事業"][0][5], "a")

    def test_voice_without_a_name_gives_nothing(self) -> None:
        doc = minutes("r07-1", "2025-02-01", [("あくつ委員", "関係のない質問です")])
        self.assertEqual(self.hits(doc), {})


class TopicHitsTest(unittest.TestCase):
    def setUp(self) -> None:
        self.index = rel.build_index({rel.normalize_text("区民農園運営事業")})

    def session(self, **extra) -> dict:
        base = {"id": "r07-1", "dateIso": "2025-02-01", "committee": "区民委員会", "hasFullText": True,
                "topics": [{"id": "topic-01", "title": "区民農園運営事業の見直しについて",
                            "exchanges": [{"voiceIndex": 7}, {"voiceIndex": 5}]}]}
        base.update(extra)
        return base

    def test_topic_title_with_name_links_to_the_first_exchange(self) -> None:
        self.assertEqual(rel.topic_hits(self.session(), self.index), {
            "区民農園運営事業": [["t", "r07-1", 5, "2025-02-01", "", None, "区民委員会"]],
        })

    def test_session_without_full_text_has_no_voice_anchor(self) -> None:
        self.assertEqual(rel.topic_hits(self.session(hasFullText=False), self.index), {
            "区民農園運営事業": [["t", "r07-1", 0, "2025-02-01", "", None, "区民委員会"]],
        })

    def test_topic_without_the_name_is_ignored(self) -> None:
        session = self.session(topics=[{"id": "topic-01", "title": "その他", "exchanges": []}])
        self.assertEqual(rel.topic_hits(session, self.index), {})


class PetitionMatchTest(unittest.TestCase):
    def test_petition_title_containing_the_name(self) -> None:
        index = rel.build_index({rel.normalize_text("区民農園運営事業")})
        petitions = [
            {"id": "p-r07-s1", "numberLabel": "令和7年 請願第1号", "title": "区民農園　運営事業の拡充を求める請願"},
            {"id": "p-r07-s2", "numberLabel": "令和7年 請願第2号", "title": "関係のない請願"},
        ]
        self.assertEqual(rel.petition_matches(petitions, index), {
            "区民農園運営事業": [{"id": "p-r07-s1", "numberLabel": "令和7年 請願第1号",
                              "title": "区民農園　運営事業の拡充を求める請願"}],
        })


class MergeTest(unittest.TestCase):
    def test_merge_sorts_by_date_then_voice_and_removes_duplicates(self) -> None:
        a = ["c", "s1", 3, "2025-02-01", "x委員", None, "区民委員会"]
        b = ["c", "s0", 9, "2024-02-01", "y委員", None, "区民委員会"]
        into: dict = {}
        rel.merge_hits(into, {"名前": [a]})
        rel.merge_hits(into, {"名前": [b, a]})
        self.assertEqual(into["名前"], [b, a])


class StraddlingDayTest(unittest.TestCase):
    def test_other_year_day_is_not_counted_twice(self) -> None:
        days = [{"id": "r05-20230112-honkaigi"}, {"id": "r04-20221220-honkaigi"}]
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "r04-plenary-minutes.js").write_text(
                "year.plenaryMinutes = " + json.dumps(days) + ";\n", encoding="utf-8")
            with mock.patch.object(rel, "DATA", root):
                got = rel.load_plenary_days("r04")
        self.assertEqual([day["id"] for day in got], ["r04-20221220-honkaigi"])


if __name__ == "__main__":
    unittest.main()


class SearchIndexTest(unittest.TestCase):
    """横断検索で、事業を質疑した議員や件数から引くための小さい索引（data/jigyo-search.js）。"""

    def test_事業ごとに質疑の件数と質疑した議員と請願の件数を持つ(self) -> None:
        names = {"事業a": {"q": [["c", "s1", 1, "2024-03-11", "西村委員", "naoko_nishimura", "予算特別委員会"],
                                 ["c", "s1", 2, "2024-03-11", "西村委員", "naoko_nishimura", "予算特別委員会"],
                                 ["p", "s2", 3, "2024-06-01", "吉田議員", "yumiko_yoshida", "本会議"],
                                 ["t", "s3", 0, "2024-07-01", "", None, "厚生委員会"]],
                          "p": [{"id": "p1"}, {"id": "p2"}]}}
        index = rel.build_search_index(names)
        self.assertEqual(index, {"事業a": {"n": 4, "m": ["naoko_nishimura", "yumiko_yoshida"], "p": 2}})

    def test_議員IDの無い発言は件数にだけ数え請願だけの事業も残す(self) -> None:
        names = {"事業b": {"q": [["c", "s1", 1, "2024-03-11", "ひがし委員", None, "決算特別委員会"]]},
                 "事業c": {"p": [{"id": "p1"}]}}
        index = rel.build_search_index(names)
        self.assertEqual(index["事業b"], {"n": 1, "m": [], "p": 0})
        self.assertEqual(index["事業c"], {"n": 0, "m": [], "p": 1})


class GeneratedSearchIndexTest(unittest.TestCase):
    """生成済みの data/jigyo-search.js が、data/jigyo-relations.js と食い違っていない。"""

    def test_関連データから作り直した索引と一致する(self) -> None:
        expected = rel.build_search_index(rel.read_generated()["names"])
        actual = rel.read_generated_search()
        self.assertEqual(actual["names"], expected)

    def test_索引は元の関連データより十分小さい(self) -> None:
        self.assertLess(rel.SEARCH_PATH.stat().st_size, rel.OUT_PATH.stat().st_size // 3)
