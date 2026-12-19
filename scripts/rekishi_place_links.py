#!/usr/bin/env python3
"""出来事・人物と、既存の地図の地点を結ぶ対応表と、その書き込み。

結ぶのは「出来事・人物の出典が、その寺社・墓・遺跡そのものを舞台にしている」ものだけ。
所蔵先（品川歴史館が浮世絵を持つ、など）や、現在の位置が当時の場所と同じと
確かめられないものは結ばない。

実行: python3 scripts/rekishi_place_links.py
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

# 出来事 id -> 地点 id のリスト
EVENT_LINKS: dict[str, list[str]] = {
    "ev-1798-hozenji-hyakuban-junrei-to": ["pl-2de8c135d9"],
    "ev-1874-shinagawa-gakko-ninka": ["pl-2de8c135d9"],
    "ev-1881-kaiin-kishukusho": ["pl-114fca2745"],
    "ev-1691-tamerou": ["pl-d482d53825"],
    "ev-1708-zutsuka": ["pl-d482d53825"],
    "ev-1865-tsunami-kuyoto": ["pl-d482d53825"],
    "ev-1873-kogyosha": ["pl-f0dec3262a"],
    "ev-1926-takuan-mabuchi-shiseki": ["pl-f0dec3262a"],
    "ev-1639-tokaiji-meimei-rinsenin": ["pl-f0dec3262a"],
    "ev-1660-tokaiji-ezu": ["pl-f0dec3262a"],
    "ev-1694-tokaiji-doyu-seibi": ["pl-f0dec3262a"],
    "ev-1637-tokaiji-yochi-sesshu": ["pl-f0dec3262a", "pl-76fe732985"],
    "ev-1948-edo-gyogyo-konpon-hi": ["pl-bdeb7c9ebc"],
    "ev-1648-shinagawa-jinja-torii": ["pl-548dab732d"],
    "ev-1869-shinagawa-jinja-nenju-gyoji-hokoku": ["pl-548dab732d"],
    "ev-1985-shinagawa-rekishikan-secchi": ["pl-6b12d55eea"],
    "ev-2024-rekishikan-renewal": ["pl-6b12d55eea"],
    "ev-1983-oikashima-hakken": ["pl-9faa86944e"],
    "ev-1634-myokokuji-garan-saiken": ["pl-11e5d5f153"],
    "ev-1652-gangyoji-shibarare-jizo": ["pl-d2ec933e85"],
    "ev-1658-zenpukuji-nenbutsu-kuyoto": ["pl-26ec6dd1d6"],
    "ev-1668-honkakuji-shomenkongo-koshinto": ["pl-5771f69832"],
    "ev-1635-koshinto": ["pl-77e6b7ccf6"],
    "ev-1687-tokuzoji-shiojizo": ["pl-77e6b7ccf6"],
    "ev-1878-hino-gakko": ["pl-77e6b7ccf6"],
    "ev-1799-anrakuji-nisaru-koshinto": ["pl-ff5af64894"],
    "ev-1926-yogyokuin": ["pl-84abe86d27"],
    "ev-1656-raikoin-nenbutsu-kuyoto-meireki": ["pl-1571b5feff"],
    "ev-1667-oimura-nenbutsuko-todo": ["pl-1571b5feff"],
    "ev-1669-saikoji-onna-nenbutsuko": ["pl-6840966074"],
    "ev-jomon-saikoji": ["pl-6840966074"],
    "ev-1708-shinagawadera-rokujizo": ["pl-7ee2886587"],
    "ev-1793-kaiganji-amida-zazo": ["pl-0eb88578f1"],
    "ev-1495-kaiganji-gorinto": ["pl-0eb88578f1"],
}

# 人物 id -> 地点 id のリスト（墓・墓所・寺での事績）
PERSON_LINKS: dict[str, list[str]] = {
    "pe-sakurai-kashichi": ["pl-2de8c135d9"],
    "pe-morita-setsu": ["pl-2de8c135d9"],
    "pe-sakurai-otaro": ["pl-2de8c135d9"],
    "pe-sugiura-tetsugoro": ["pl-114fca2745"],
    "pe-inoue-masaru": ["pl-f0dec3262a"],
    "pe-shimakura-chiyoko": ["pl-f0dec3262a"],
    "pe-rikkansai-soan": ["pl-f0dec3262a"],
    "pe-ito-koan": ["pl-f0dec3262a"],
    "pe-hosokawa-mitsunao": ["pl-f0dec3262a"],
    "pe-koide-yoshichika": ["pl-f0dec3262a"],
    "pe-sanjo-sanetomi": ["pl-f0dec3262a"],
    "pe-ito-ittosai": ["pl-11e5d5f153"],
    "pe-ohashi-seitaro": ["pl-cd976dd9ea"],
    "pe-murata-kakuko": ["pl-d2ec933e85"],
    "pe-toyomichi-shunkai": ["pl-ffc3a17a80"],
    "pe-yamamura-koka": ["pl-b6be9a0b55"],
    "pe-oshima-ryota": ["pl-b6be9a0b55"],
    "pe-takahashi-katsuzo": ["pl-7d7cbe40c4"],
    "pe-ryutei-tanehiko": ["pl-dafea215f8"],
    "pe-shirai-chosui": ["pl-fdbb23509c"],
    "pe-shunjuan-hakuyu": ["pl-8a95cef577"],
    "pe-iwakura-tomomi": ["pl-daac383d0f"],
    "pe-ebisawa-keizaburo": ["pl-9aaa87e538"],
}


def apply_links(text: str, item_id: str, place_ids: list[str]) -> str:
    """`"id": "<item_id>"` の項目の relatedPlaces に地点を足した文章を返す。

    既に結ばれている地点は重複させない。relatedPlaces が無い項目は sources の前に足す。
    """
    marker = f'"id": "{item_id}"'
    start = text.find(marker)
    if start < 0:
        raise KeyError(f"{item_id} が見つかりません")
    nxt = text.find('"id": "', start + len(marker))
    end = nxt if nxt >= 0 else len(text)
    block = text[start:end]
    m = re.search(r'^(?P<ind>[ ]*)"relatedPlaces": \[(?P<body>[^\]]*)\](?P<comma>,?)$', block, re.M)
    if m:
        have = re.findall(r'"([^"]+)"', m.group("body"))
        merged = have + [p for p in place_ids if p not in have]
        line = f'{m.group("ind")}"relatedPlaces": [{", ".join(chr(34) + p + chr(34) for p in merged)}]{m.group("comma")}'
        block = block[:m.start()] + line + block[m.end():]
    else:
        s = re.search(r'^(?P<ind>[ ]*)"sources": ', block, re.M)
        if not s:
            raise ValueError(f"{item_id} に sources が見つかりません")
        line = f'{s.group("ind")}"relatedPlaces": [{", ".join(chr(34) + p + chr(34) for p in place_ids)}],\n'
        block = block[:s.start()] + line + block[s.start():]
    return text[:start] + block + text[end:]


def main() -> int:
    for fname, links in (("rekishi-events.js", EVENT_LINKS), ("rekishi-people.js", PERSON_LINKS)):
        path = ROOT / "data" / fname
        text = path.read_text(encoding="utf-8")
        for item_id, places in links.items():
            text = apply_links(text, item_id, places)
        path.write_text(text, encoding="utf-8")
        print(f"{fname}: {len(links)}件を結びました")
    return 0


if __name__ == "__main__":
    sys.exit(main())
